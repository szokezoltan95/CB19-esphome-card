import { DEFAULT_UI_CONFIG } from "./utils/ui-config";
import { getPath } from "./utils/config-utils";
import { POST_STYLES, WING_STYLES } from "./gate-design";

export type FieldKind = "boolean" | "select" | "text" | "number" | "icon" | "color" | "entity";
export interface Field {
  path: string;
  label: string;
  kind: FieldKind;
  options?: { label: string; value: string | boolean }[];
  domain?: string;
  help?: string;
  default?: unknown;
}
const opts = (...values: (string | boolean)[]) => values.map(value => ({
  label: typeof value === "boolean" ? value ? "Always" : "Never" : value.charAt(0).toUpperCase()+value.slice(1).replace(/_/g," "), value,
}));
const field = (path: string, label: string, kind: FieldKind, options?: Field["options"], help?: string): Field =>
  ({path,label,kind,options,help,default:getPath({ui:DEFAULT_UI_CONFIG},path)});
const b = (path:string,label:string) => field(path,label,"boolean");
const t = (path:string,label:string,help?:string) => field(path,label,"text",undefined,help);
const actions = ["open","stop","close","pedestrian"] as const;
const actionLabel = (a:string) => a[0].toUpperCase()+a.slice(1);
export const LAYOUT_FIELDS = [
  field("ui.view_mode","View mode","select",opts("graphic","text","hybrid")),
  b("ui.header.enabled","Show header"), t("ui.header.title","Header title"),
  b("ui.header.show_state","Show gate state in header"), b("ui.header.show_position","Show position in header"),
];
export const GRAPHIC_FIELDS = [
  field("ui.graphic.post_style","Post style","select",Object.entries(POST_STYLES).map(([value,label])=>({value,label}))),
  field("ui.graphic.wing_style","Gate wing style","select",Object.entries(WING_STYLES).map(([value,label])=>({value,label}))),
  ...[["post_color","Post color"],["cap_color","Post cap color"],["wing_color","Wing color"],["frame_color","Frame / outline color"],["hinge_color","Hinge color"]].map(([key,label])=>field("ui.graphic."+key,label,"color")),
];
export const CONTROL_FIELDS = [
  b("ui.controls.enabled","Show control buttons"),
  b("ui.controls.show_open","Show Open"), b("ui.controls.show_stop","Show Stop"), b("ui.controls.show_close","Show Close"),
  field("ui.controls.show_pedestrian","Pedestrian button","select",opts("auto",true,false)),
  b("ui.controls.available_action_tint","Highlight available actions"),
  field("ui.effects.active_action","Active action effect","select",opts("none","pulse","blink","glow")),
];
export const SETTINGS_FIELDS: Field[] = [
  b("ui.settings_button.enabled","Show settings button"),
  field("ui.header.settings_button_position","Settings button position","select",opts("header","graphic","none")),
  {path:"settings_action",label:"Settings action",kind:"select",default:"device_page",options:[{label:"Device page",value:"device_page"},{label:"More info",value:"more_info"},{label:"Disabled",value:false}]},
  t("settings_path","Custom device page / navigation path","Optional. Takes precedence over automatic device-page navigation."),
  {path:"settings_entity",label:"More-info entity",kind:"entity"},
  {path:"settings_device_entity",label:"Device lookup entity",kind:"entity",help:"Optional entity used to find the device page."},
];
export const ICON_FIELDS = actions.map(a=>field("ui.icons."+a,actionLabel(a)+" icon","icon"));
export const COLOR_FIELDS = actions.map(a=>({action:a, label:actionLabel(a),fields:
  ["button_default","button_active","button_available","icon_default","icon_active","icon_available"].map(k=>field("ui.colors."+k+"."+a,k.replace(/_/g," ").replace(/^./, c=>c.toUpperCase()),"color"))
}));
export const SPACING_FIELDS = Object.keys(DEFAULT_UI_CONFIG.padding).map(k=>t("ui.padding."+k,k.replace(/_/g," ").replace(/^./,c=>c.toUpperCase()),"CSS length(s), e.g. 8px or 8px 10px 8px."));
export const ALIGN_FIELDS = Object.keys(DEFAULT_UI_CONFIG.icon_tune).map(k=>field("ui.icon_tune."+k,k.replace(/_/g," ").toUpperCase()+" (px)","number"));
export const CORE_FIELDS: Field[] = [
  {path:"motor1_side",label:"Motor 1 side",kind:"select",default:"left",options:opts("left","right")},
  {path:"show_debug",label:"Show debug information",kind:"boolean",default:false},
];
