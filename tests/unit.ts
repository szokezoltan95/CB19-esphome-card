import {test} from "node:test";
import assert from "node:assert/strict";
import { buildEntities, ENTITY_ROLES, ROLE_KEYS } from "../src/utils/entities";
import { createDefaultCardConfig, discoverDevices, configForDevice, canPressButton } from "../src/utils/device-discovery";
import { setPath } from "../src/utils/config-utils";
import { DEFAULT_UI_CONFIG, resolveUiConfig } from "../src/utils/ui-config";
import { ALIGN_FIELDS, COLOR_FIELDS, CONTROL_FIELDS, GRAPHIC_FIELDS, ICON_FIELDS, LAYOUT_FIELDS, SETTINGS_FIELDS, SPACING_FIELDS } from "../src/editor-schema";
import { buildGateArt, POST_STYLES, WING_STYLES } from "../src/gate-design";
import { gateWingRatios } from "../src/gate-svg";
import type { Cb19GateCardConfig, GateStatus } from "../src/types";
const base: Cb19GateCardConfig = {type:"custom:cb19-esphome-card",controller:"cb19_gate"};
const sample: GateStatus = {position:50,motor1Position:100,motor2Position:0,rawState:"PedOpened",label:"Ped Open",moving:false,fullyOpened:false,fullyClosed:false,pedOpened:true,manualStop:false,photocell:false,obstruction:false,pedestrianEnabled:true,lastAck:""};
function makeHass(...devices:string[]) {
  const entities: Record<string,any>={}, states: Record<string,any>={}, dev: Record<string,any>={};
  for(const name of devices) {
    dev[name]={id:name,name,identifiers:[["esphome",name]]};
    for(const key of ROLE_KEYS) {
      const [,domain,suffix]=ENTITY_ROLES[key];
      const id=domain+"."+name+"_"+(key==="ped_opened"?"pedestrian_opened":suffix);
      entities[id]={entity_id:id,device_id:name,platform:"esphome",original_name:suffix.replace(/_/g," ")};
      states[id]={state:"unknown",attributes:{}};
    }
  }
  return {entities,states,devices:dev};
}
test("legacy mapping + partial overrides + original defaults",()=>{
  assert.equal(buildEntities(base).pedOpened,"binary_sensor.cb19_gate_ped_opened");
  assert.equal(buildEntities({...base,entities:{open_button:"button.custom"}}).openButton,"button.custom");
  assert.equal(resolveUiConfig(base).graphic.wing_style,"classic");
  assert.equal(resolveUiConfig({...base,ui:{header:{enabled:true}}}).header.title,"Gate");
});
test("all legacy and new UI fields represented exactly once",()=>{
  const all=[...LAYOUT_FIELDS,...CONTROL_FIELDS,...GRAPHIC_FIELDS,...ICON_FIELDS,...COLOR_FIELDS.flatMap(g=>g.fields),...SETTINGS_FIELDS,...SPACING_FIELDS,...ALIGN_FIELDS];
  function leafPaths(o:any,path="ui"):string[] {return Object.entries(o).flatMap(([k,v])=>v&&typeof v==="object"?leafPaths(v,path+"."+k):[path+"."+k]);}
  const keys=all.map(f=>f.path).filter(k=>k.startsWith("ui.")).sort();
  assert.deepEqual(keys,leafPaths(DEFAULT_UI_CONFIG).sort());
  assert.equal(keys.length,64);
});
test("editing preserves unknown fields, false, zero and nested siblings",()=>{
  const original={...base,extra:"x",ui:{header:{title:"Custom",enabled:true},colors:{icon_default:{open:"var(--x)"}}}} as any;
  const edited=setPath(original,"ui.header.enabled",false);
  assert.equal(edited.ui?.header?.enabled,false);
  assert.equal(edited.ui?.header?.title,"Custom");
  assert.equal((edited as any).extra,"x");
  assert.equal(edited.ui?.colors?.icon_default?.open,"var(--x)");
  assert.equal(original.ui.header.enabled,true);
  assert.equal(setPath(edited,"ui.icon_tune.open_x",0).ui?.icon_tune?.open_x,0);
  assert.equal(setPath(edited,"ui.header.enabled",undefined).ui?.header?.title,"Custom");
});
test("complete discovery and alternative pedestrian status spelling",()=>{
  const hass=makeHass("front");
  const [device]=discoverDevices(hass);
  assert.equal(device.matched,17);
  assert.equal(device.entities.ped_opened,"binary_sensor.front_pedestrian_opened");
  assert.equal(device.entities.open_button,"button.front_open");
  assert.equal(createDefaultCardConfig(hass).device_id,"front");
});
test("minimal firmware example is recognised without motor position sensors",()=>{
  const hass=makeHass("front");
  const keep=["gate_state","gate_position","open","close","stop","pedestrian_open"];
  for(const id of Object.keys(hass.entities)) if(!keep.some(role=>id.split(".")[1]==="front_"+role)) delete hass.entities[id];
  assert.equal(discoverDevices(hass)[0].matched,6);
});
test("two devices never cross-map and require explicit choice",()=>{
  const hass=makeHass("front","rear");
  const devices=discoverDevices(hass);
  assert.equal(devices.length,2);
  assert.equal(createDefaultCardConfig(hass).device_id,undefined);
  assert.equal(buildEntities(configForDevice(base,devices[1])).openButton,"button.rear_open");
});
test("renamed and ambiguous entities; no device fallback for missing controls",()=>{
  const hass=makeHass("front");
  const renamed="button.my_renamed_open";
  hass.entities[renamed]={...hass.entities["button.front_open"],entity_id:renamed,original_name:"Open"};
  delete hass.entities["button.front_open"];
  const [d]=discoverDevices(hass);
  assert.equal(d.entities.open_button,renamed);
  const duplicate="button.second_renamed_open";
  hass.entities[duplicate]={...hass.entities[renamed],entity_id:duplicate};
  const [ambiguous]=discoverDevices(hass);
  assert.equal(ambiguous.entities.open_button,undefined);
  assert.equal(buildEntities(configForDevice(base,ambiguous)).openButton,"");
});
test("gate button guard blocks previews, unavailable and wrong device",()=>{
  const hass=makeHass("front","rear");
  const [d]=discoverDevices(hass);
  const config=configForDevice(base,d);
  assert.equal(canPressButton(hass,config,"button.front_open"),true);
  assert.equal(canPressButton(hass,config,"button.front_open",true),false);
  assert.equal(canPressButton(hass,config,"button.rear_open"),false);
  assert.equal(canPressButton(hass,config,"button.missing"),false);
  hass.states["button.front_open"].state="unavailable";
  assert.equal(canPressButton(hass,config,"button.front_open"),false);
  assert.equal(canPressButton(hass,base,"button.rear_open"),true);
});
test("every graphic combination keeps unique wing and post groups",()=>{
  for(const post_style of Object.keys(POST_STYLES) as (keyof typeof POST_STYLES)[]) {
    for(const wing_style of Object.keys(WING_STYLES) as (keyof typeof WING_STYLES)[]) {
      const art=buildGateArt({...DEFAULT_UI_CONFIG.graphic,post_style,wing_style});
      for(const id of ["left-wing-group","right-wing-group","left-post-group","right-post-group"]) assert.equal(art.split('id="'+id+'"').length,2);
      assert.match(art, /var\(--cb19-gate-wing/);
      if(wing_style!=="classic") assert.ok(!art.includes('id="left-wing"'));
      if(post_style!=="classic") assert.ok(!art.includes('id="left-post-body"'));
    }
  }
});
test("pedestrian animation respects motor side across designs",()=>{
  assert.deepEqual(gateWingRatios(sample,"left"),{leftRatio:1,rightRatio:0});
  assert.deepEqual(gateWingRatios(sample,"right"),{leftRatio:0,rightRatio:1});
  assert.deepEqual(gateWingRatios({...sample,pedOpened:false,rawState:"Opening",motor1Position:25,motor2Position:75},"right"),{leftRatio:.75,rightRatio:.25});
});
