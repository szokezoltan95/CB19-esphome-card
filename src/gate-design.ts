import { GATE_SVG } from "./gate-art";
import type { GateGraphicConfig, PostStyle, WingStyle } from "./types";

export const POST_STYLES: Record<PostStyle, string> = {
  classic: "Classic capped", square: "Square concrete", slim: "Slim steel", masonry: "Brick / masonry",
};
export const WING_STYLES: Record<WingStyle, string> = {
  classic: "Classic curved", horizontal: "Horizontal slats", vertical: "Vertical bars",
  solid: "Solid panel", mesh: "Wire mesh",
};

const frame = "var(--cb19-gate-frame, #2B2A29)";
const wing = "var(--cb19-gate-wing, #9D9E9E)";
const post = "var(--cb19-gate-post, #C5C6C6)";
const cap = "var(--cb19-gate-cap, #B2B3B3)";

function postArt(style: PostStyle, right: boolean): string {
  const x = right ? 18473.32 : 421;
  const rx = right ? x : x + 820;
  if (style === "slim") {
    return `<rect x="${rx}" y="260" width="803" height="6437" rx="60" fill="${post}" stroke="${frame}" stroke-width="100"/><rect x="${rx - 65}" y="150" width="933" height="300" fill="${cap}" stroke="${frame}" stroke-width="90"/>`;
  }
  if (style === "square" || style === "masonry") {
    let details = "";
    if (style === "masonry") {
      for (let i=1;i<9;i++) {
        const y=470+i*690;
        details += `<path d="M${x} ${y}h1623 M${x+(i%2?540:1080)} ${y-690}v690" stroke="${frame}" stroke-opacity=".48" stroke-width="65" fill="none"/>`;
      }
    }
    return `<rect x="${x}" y="470" width="1623" height="6227" fill="${post}" stroke="${frame}" stroke-width="110"/>${details}<rect x="${x-260}" y="180" width="2143" height="450" rx="35" fill="${cap}" stroke="${frame}" stroke-width="100"/>`;
  }
  return "";
}

function wingArt(style: WingStyle, right: boolean): string {
  const x = right ? 10317 : 2292;
  const y = 800, w = 7908, h = 5594;
  const r = (xx:number, yy:number, ww:number, hh:number, fill:string) =>
    `<rect x="${xx}" y="${yy}" width="${ww}" height="${hh}" fill="${fill}"/>`;
  let content = "";
  if (style === "solid") {
    content = r(x+180,y+180,w-360,h-360,wing);
  } else if (style === "horizontal") {
    for(let i=0;i<8;i++) content += r(x+185,y+180+i*665,w-370,490,wing);
  } else if (style === "vertical") {
    for(let i=0;i<12;i++) content += r(x+220+i*640,y+185,290,h-370,wing);
  } else if (style === "mesh") {
    // Orthogonal mesh, fixed geometry without externally supplied SVG markup.
    for(let i=1;i<16;i++) content += r(x+i*w/16-34,y+150,68,h-300,wing);
    for(let i=1;i<11;i++) content += r(x+150,y+i*h/11-34,w-300,68,wing);
  }
  return `${content}<rect x="${x+95}" y="${y+95}" width="${w-190}" height="${h-190}" fill="none" stroke="${frame}" stroke-width="190"/>`;
}

export function buildGateArt(graphic: GateGraphicConfig): string {
  // Keep the original SVG and hinge geometry. All alternatives share the same
  // wing edges and transform groups, so motor animation works for every design.
  let svg = GATE_SVG
    .replace(".fil0 { fill:#9D9E9E; }", ".fil0 { fill:var(--cb19-gate-wing, #9D9E9E); }")
    .replace(".fil1 { fill:#C5C6C6; }", ".fil1 { fill:var(--cb19-gate-post, #C5C6C6); }")
    .replace(".fil2 { fill:#B2B3B3; }", ".fil2 { fill:var(--cb19-gate-cap, #B2B3B3); }")
    .replace(".fil3 { fill:#2B2A29; }", ".fil3 { fill:var(--cb19-gate-hinge, #2B2A29); }")
    .replace(/stroke:#2B2A29;/g, "stroke:var(--cb19-gate-frame, #2B2A29);");
  for (const side of ["left","right"] as const) {
    if (["square","slim","masonry"].includes(graphic.post_style)) {
      svg = svg.replace(new RegExp(`(<g id="${side}-post-group">)[\\s\\S]*?(</g>)`),
        (_, a, b) => a + postArt(graphic.post_style, side === "right") + b);
    }
    if (["horizontal","vertical","solid","mesh"].includes(graphic.wing_style)) {
      svg = svg.replace(new RegExp(`(<g id="${side}-wing-group"[^>]*>)[\\s\\S]*?(</g>)`),
        (_, a, b) => a + wingArt(graphic.wing_style, side === "right") + b);
    }
  }
  return svg;
}
