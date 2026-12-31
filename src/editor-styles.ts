import { css } from "lit";
export const editorStyles = css`
  :host { display:block; color:var(--primary-text-color); }
  * { box-sizing:border-box; }
  details { border:1px solid var(--divider-color,#aaa5); border-radius:12px; margin:10px 0; overflow:hidden; }
  summary { padding:14px; cursor:pointer; font-weight:600; }
  .content { padding:0 12px 12px; display:grid; gap:12px; }
  .field { display:grid; gap:5px; min-width:0; }
  .boolean-fallback { grid-template-columns:1fr auto; align-items:center; }
  .boolean-fallback input { margin:0 6px; accent-color:var(--primary-color); }
  .field-head { display:flex; align-items:center; gap:6px; justify-content:space-between; }
  .field label { font-size:.86rem; font-weight:500; }
  small,.helper { color:var(--secondary-text-color); font-size:.78rem; line-height:1.35; }
  .grid { display:grid; gap:12px; grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr)); }
  select,input:not([type=checkbox]) { min-width:0; width:100%; min-height:40px; border:1px solid var(--divider-color,#aaa); border-radius:6px; background:var(--secondary-background-color); color:var(--primary-text-color); font:inherit; padding:7px; }
  input[type=color] { width:42px; min-height:38px; padding:3px; flex:none; }
  .inline { display:flex; gap:8px; align-items:center; }
  .inline > :last-child { flex:1; min-width:0; }
  .reset { border:none; background:none; color:var(--primary-color); cursor:pointer; font:inherit; font-size:.75rem; padding:4px; }
  button { font:inherit; cursor:pointer; color:var(--primary-color); background:transparent; border:1px solid var(--divider-color); border-radius:7px; padding:8px; }
  button:disabled { opacity:.5; cursor:default; }
  .status { padding:10px; border-radius:8px; background:var(--secondary-background-color); font-size:.83rem; }
  .warning { color:var(--warning-color,#e99b00); }
  .success { color:var(--success-color,#43a047); }
  .color-row { display:flex; align-items:center; gap:6px; }
  .swatch { width:32px; height:32px; border:1px solid var(--divider-color); border-radius:6px; flex:none; }
  .color-row input[type=text] { flex:1; }
  .graphic-preview { padding:8px; background:var(--card-background-color); border-radius:8px; }
  .graphic-preview svg { display:block; width:100%; max-height:120px; }
  .gate-svg-wrap { width:100%; }
  .section-note { margin:0; font-size:.82rem; color:var(--secondary-text-color); }
  :focus-visible { outline:2px solid var(--primary-color); outline-offset:2px; }
`;
