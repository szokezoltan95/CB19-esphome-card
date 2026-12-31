import { LitElement, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import type { Cb19GateCardConfig, GateEntitiesConfig, GateStatus } from "./types";
import { editorStyles } from "./editor-styles";
import { ALIGN_FIELDS, COLOR_FIELDS, CONTROL_FIELDS, CORE_FIELDS, GRAPHIC_FIELDS, ICON_FIELDS, LAYOUT_FIELDS, SETTINGS_FIELDS, SPACING_FIELDS, type Field } from "./editor-schema";
import { getPath, setPath } from "./utils/config-utils";
import { buildEntities, ENTITY_ROLES, ROLE_KEYS } from "./utils/entities";
import { discoverDevices, registryEntities, registryDevices, configForDevice, type Candidate, type RegistryEntity, type RegistryDevice } from "./utils/device-discovery";
import { resolveUiConfig } from "./utils/ui-config";
import { renderGateSvg } from "./gate-svg";
import { styleMap } from "lit/directives/style-map.js";

const SAMPLE: GateStatus = {
  position: 0, motor1Position: 0, motor2Position: 0, rawState:"Closed", label:"Closed",
  moving:false, fullyOpened:false, fullyClosed:true, pedOpened:false, manualStop:false,
  photocell:false, obstruction:false, pedestrianEnabled:true, lastAck:"",
};

@customElement("cb19-esphome-card-editor")
export class Cb19CardEditor extends LitElement {
  static styles = [editorStyles];
  @property({attribute:false}) hass: any;
  @state() private config: Cb19GateCardConfig = {type:"custom:cb19-esphome-card",controller:""};
  @state() private fullEntities?: RegistryEntity[];
  @state() private fullDevices?: RegistryDevice[];
  @state() private registryError = false;
  @state() private nativeReady = false;
  @state() private previewPosition = "closed";
  private connection: unknown;
  private fetchGeneration = 0;
  private nativeAttempted = false;

  setConfig(config: Cb19GateCardConfig) { this.config = config; }
  protected updated() {
    if (this.hass && this.connection !== (this.hass.connection ?? this.hass.callWS ?? true)) {
      this.connection = this.hass.connection ?? this.hass.callWS ?? true;
      void this.loadRegistry();
    }
    if (!this.nativeAttempted && this.hass) {
      this.nativeAttempted = true;
      void this.loadNative();
    }
  }

  private async loadNative() {
    // Core components are lazy-loaded. Ask a built-in card editor to load them,
    // but fall back to standard controls rather than depending on private paths.
    try {
      if (!customElements.get("ha-selector")) {
        const helpers = await (window as any).loadCardHelpers?.();
        const card = helpers?.createCardElement({type:"entities",entities:[]});
        await card?.constructor?.getConfigElement?.();
      }
    } catch { /* standard controls remain available */ }
    if (customElements.get("ha-selector")) this.nativeReady = true;
    else void customElements.whenDefined("ha-selector").then(()=>{if(this.isConnected) this.nativeReady = true;});
  }
  private async loadRegistry() {
    const generation = ++this.fetchGeneration;
    this.registryError = false;
    try {
      if (!this.hass?.callWS) return;
      const [entities, devices] = await Promise.all([
        this.hass.callWS({type:"config/entity_registry/list"}),
        this.hass.callWS({type:"config/device_registry/list"}),
      ]);
      if (generation !== this.fetchGeneration) return;
      if (Array.isArray(entities)) this.fullEntities = entities;
      if (Array.isArray(devices)) this.fullDevices = devices;
    } catch {
      if (generation === this.fetchGeneration) this.registryError = true;
    }
  }
  private get entries() {
    // Full registry adds original names; live frontend registry wins for current
    // device IDs and entity presence where available.
    const live = registryEntities(this.hass);
    if (!this.fullEntities) return live;
    if (!live.length) return this.fullEntities;
    const full = new Map(this.fullEntities.map(e=>[e.entity_id,e]));
    return live.map(e=>({...full.get(e.entity_id),...e,
      original_name:e.original_name ?? full.get(e.entity_id)?.original_name,
      platform:e.platform ?? full.get(e.entity_id)?.platform,
    }));
  }
  private get candidates() {
    return discoverDevices(this.hass,this.entries,this.fullDevices ?? registryDevices(this.hass));
  }
  private emit(config: Cb19GateCardConfig) {
    this.config = config;
    this.dispatchEvent(new CustomEvent("config-changed",{detail:{config},bubbles:true,composed:true}));
  }
  private change(path: string, value: unknown) {
    if (getPath(this.config,path) !== value) this.emit(setPath(this.config,path,value));
  }
  private selectDevice(id: string) {
    if (id === (this.config.device_id ?? "")) return;
    if (!id) {
      // Keep explicitly assigned IDs when changing to manual mode.
      this.emit(setPath(this.config,"device_id",undefined));
      return;
    }
    const candidate = this.candidates.find(d=>d.id===id);
    if (candidate) this.emit(configForDevice(this.config,candidate));
  }
  private fillMissing(candidate: Candidate) {
    const entities = {...this.config.entities};
    for (const key of ROLE_KEYS) if (!entities[key] && candidate.entities[key]) entities[key] = candidate.entities[key];
    this.emit({...this.config,entities});
  }

  private renderField(field: Field) {
    const stored = getPath(this.config,field.path);
    const value = stored ?? field.default ?? "";
    const id = "field-" + field.path.replace(/\./g,"-");
    const reset = () => this.change(field.path,undefined);
    let control;
    if (field.kind === "select") {
      const current = field.options?.findIndex(o=>o.value===value) ?? -1;
      control = html`<select id=${id} .value=${String(current)} @change=${(e:Event)=>{
        const option=field.options?.[Number((e.target as HTMLSelectElement).value)];
        if(option) this.change(field.path,option.value);
      }}>
        ${current<0?html`<option value="-1">${String(value)} (custom)</option>`:nothing}
        ${field.options?.map((o,i)=>html`<option value=${String(i)} ?selected=${i===current}>${o.label}</option>`)}
      </select>`;
    } else if (field.kind === "entity") {
      control = this.renderEntityInput(id,String(value),field.domain,(v)=>this.change(field.path,v || undefined));
    } else if (field.kind === "color") {
      const valid = typeof value==="string" && CSS.supports("color",value);
      const hex = /^#[0-9a-f]{6}$/i.test(String(value)) ? String(value) : "#888888";
      control = html`<div class="color-row">
        <span class="swatch" style=${styleMap({backgroundColor:valid?String(value):"transparent"})}></span>
        <input type="color" aria-label=${field.label+" color picker"} .value=${hex} @input=${(e:Event)=>this.change(field.path,(e.target as HTMLInputElement).value)}>
        <input id=${id} type="text" .value=${String(value)} @change=${(e:Event)=>{
          const v=(e.target as HTMLInputElement).value.trim();
          if(!v || CSS.supports("color",v)) this.change(field.path,v||undefined);
          else { (e.target as HTMLInputElement).setCustomValidity("Invalid CSS color"); (e.target as HTMLInputElement).reportValidity(); }
        }} @input=${(e:Event)=>(e.target as HTMLInputElement).setCustomValidity("")}>
      </div>`;
    } else if (this.nativeReady && ["boolean","icon","number","text"].includes(field.kind)) {
      const selector = field.kind==="number" ? {number:{mode:"box",step:1}} :
        field.kind==="icon" ? {icon:{}} : field.kind==="boolean" ? {boolean:{}} : {text:{}};
      control = html`<ha-selector id=${id} .hass=${this.hass} .selector=${selector} .value=${value}
        .label=${field.label} @value-changed=${(e:CustomEvent)=>{
          e.stopPropagation();
          const v=e.detail.value;
          if(field.kind==="number" && (v===""||v===undefined||!Number.isFinite(Number(v)))) return;
          this.change(field.path,field.kind==="number"?Number(v):v);
        }}></ha-selector>`;
    } else if (field.kind === "boolean") {
      control = html`<input id=${id} type="checkbox" .checked=${Boolean(value)} @change=${(e:Event)=>this.change(field.path,(e.target as HTMLInputElement).checked)}>`;
    } else {
      control = html`<input id=${id} type=${field.kind==="number"?"number":"text"} .value=${String(value)} @change=${(e:Event)=>{
        const v=(e.target as HTMLInputElement).value;
        if(field.kind==="number" && (v===""||!Number.isFinite(Number(v)))) return;
        this.change(field.path,field.kind==="number"?Number(v):v);
      }}>`;
    }
    return html`<div class=${"field"+(field.kind==="boolean"&&!this.nativeReady?" boolean-fallback":"")}><div class="field-head"><label for=${id}>${field.label}</label>
      ${stored!==undefined?html`<button class="reset" title="Reset to default" @click=${reset}>Reset</button>`:nothing}
      </div>${control}${field.help?html`<small>${field.help}</small>`:nothing}</div>`;
  }

  private renderEntityInput(id:string,value:string,domain:string|undefined,change:(v:string)=>void,deviceId?:string) {
    const allowed = deviceId ? this.entries.filter(e=>e.device_id===deviceId&&!e.disabled_by&&(!domain||e.entity_id.startsWith(domain+"."))).map(e=>e.entity_id) :
      [...new Set([...Object.keys(this.hass?.states??{}),...this.entries.map(e=>e.entity_id)])].filter(e=>!domain||e.startsWith(domain+"."));
    const apply = (v:string) => {
      if (!v || (( !domain || v.startsWith(domain+".")) && (!deviceId || allowed.includes(v)))) change(v);
    };
    if (this.nativeReady && (!deviceId || allowed.length)) {
      const entity = {...(domain?{domain}:{}),...(deviceId?{include_entities:allowed}:{})};
      return html`<ha-selector id=${id} .hass=${this.hass} .selector=${{entity}} .value=${value||undefined}
        @value-changed=${(e:CustomEvent)=>{e.stopPropagation();apply(e.detail.value??"");}}></ha-selector>`;
    }
    return html`<input id=${id} type="text" list=${id+"-list"} .value=${value} @change=${(e:Event)=>{
      const input=e.target as HTMLInputElement;
      const v=input.value.trim();
      if(v&&deviceId&&!allowed.includes(v)){input.setCustomValidity("Choose an entity from this device");input.reportValidity();return;}
      input.setCustomValidity("");apply(v);
    }} @input=${(e:Event)=>(e.target as HTMLInputElement).setCustomValidity("")}>
    <datalist id=${id+"-list"}>${allowed.sort().map(e=>html`<option value=${e}></option>`)}</datalist>`;
  }

  private renderMapping() {
    const effective=buildEntities(this.config);
    return html`<details><summary>Entity mapping (17)</summary><div class="content">
      <p class="section-note">Override individual roles. In device mode only entities belonging to the selected device are accepted.</p>
      ${ROLE_KEYS.map(key=>{
        const [target,domain]=ENTITY_ROLES[key];
        const value=effective[target];
        const present=!!value&&(!!this.hass?.states?.[value]||this.entries.some(e=>e.entity_id===value && !e.disabled_by));
        return html`<div class="field"><div class="field-head"><label for=${"map-"+key}>${key.replace(/_/g," ")}</label>
          <small class=${present?"success":"warning"}>${present?"Mapped":"Missing"}</small></div>
          ${this.renderEntityInput("map-"+key,value,domain,v=>this.change("entities."+key,v|| (this.config.device_id? "":undefined)),this.config.device_id)}
          ${this.config.entities?.[key]!==undefined?html`<button class="reset" @click=${()=>this.change("entities."+key,undefined)}>Clear override</button>`:nothing}
        </div>`;
      })}
    </div></details>`;
  }

  private section(title:string,fields:Field[],open=false) {
    return html`<details ?open=${open}><summary>${title}</summary><div class="content">${fields.map(f=>this.renderField(f))}</div></details>`;
  }
  protected render() {
    const candidates=this.candidates;
    const selected=candidates.find(d=>d.id===this.config.device_id);
    const resolved = buildEntities(this.config);
    const matched=ROLE_KEYS.filter(k=>{
      const id=resolved[ENTITY_ROLES[k][0]];
      return !!id && (this.config.device_id
        ? this.entries.some(e=>e.entity_id===id&&e.device_id===this.config.device_id&&!e.disabled_by)
        : !!this.hass?.states?.[id]||this.entries.some(e=>e.entity_id===id&&!e.disabled_by));
    }).length;
    const pos=this.previewPosition;
    const sample={...SAMPLE,position:pos==="open"?100:pos==="pedestrian"?50:0,
      motor1Position:pos==="closed"?0:100,motor2Position:pos==="open"?100:0,
      fullyClosed:pos==="closed",fullyOpened:pos==="open",pedOpened:pos==="pedestrian"};
    return html`
      <details open><summary>Device &amp; entities</summary><div class="content">
        <div class="field"><label for="cb19-device">CB19 controller</label>
        <select id="cb19-device" .value=${this.config.device_id??""} @change=${(e:Event)=>this.selectDevice((e.target as HTMLSelectElement).value)}>
          <option value="" ?selected=${!this.config.device_id}>Manual / controller prefix</option>
          ${this.config.device_id&&!selected?html`<option value=${this.config.device_id} selected>Previously selected device</option>`:nothing}
          ${candidates.map(d=>html`<option value=${d.id} ?selected=${this.config.device_id===d.id}>${d.name} (${d.matched}/17)</option>`)}
        </select></div>
        ${!candidates.length?html`<small>No compatible device automatically identified. Use a controller prefix or map entities manually.</small>`:nothing}
        ${this.registryError?html`<small>Full registry is unavailable; using frontend registry data.</small>`:nothing}
        ${!this.config.device_id?this.renderField({path:"controller",label:"Controller entity prefix",kind:"text",default:"",help:"e.g. cb19_gate"}):nothing}
        <div class="status"><span class=${matched===17?"success":"warning"}>${matched} / 17 entities mapped</span>
          ${matched<17?html`<small> · Review missing roles below.</small>`:nothing}
        </div>
        ${selected?html`<button @click=${()=>this.fillMissing(selected)}>Detect missing entities</button>`:nothing}
        <button @click=${()=>this.loadRegistry()}>Refresh device list</button>
        <small>Changing devices replaces the entity mapping, not your appearance settings.</small>
        ${this.renderField(CORE_FIELDS[0])}
        <small>As drawn: Motor 1 is the ${this.config.motor1_side === "right"?"right":"left"} wing.</small>
        ${this.renderMapping()}
      </div></details>
      ${this.section("Appearance & header",LAYOUT_FIELDS,true)}
      <details><summary>Gate graphics</summary><div class="content">
        <div class="graphic-preview">${renderGateSvg(sample,this.config.motor1_side??"left",resolveUiConfig(this.config).graphic)}</div>
        <div class="field"><label for="graphic-position">Graphic preview (no gate movement)</label>
          <select id="graphic-position" .value=${pos} @change=${(e:Event)=>this.previewPosition=(e.target as HTMLSelectElement).value}>
            <option value="closed">Closed</option><option value="open">Open</option><option value="pedestrian">Pedestrian open</option>
          </select></div>
        ${GRAPHIC_FIELDS.map(f=>this.renderField(f))}
      </div></details>
      ${this.section("Control buttons & effects",CONTROL_FIELDS)}
      ${this.section("Settings button",SETTINGS_FIELDS)}
      ${this.section("Icons",ICON_FIELDS)}
      <details><summary>Button &amp; icon colors</summary><div class="content">
        <small>Use a color picker or enter CSS colors, including theme variables and color-mix().</small>
        ${COLOR_FIELDS.map(group=>this.section(group.label,group.fields))}
      </div></details>
      ${this.section("Spacing",SPACING_FIELDS)}
      ${this.section("Icon alignment",ALIGN_FIELDS)}
      ${this.section("Advanced", [CORE_FIELDS[1]])}
    `;
  }
}
