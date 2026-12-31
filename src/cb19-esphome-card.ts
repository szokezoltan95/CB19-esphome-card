import { LitElement, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "./cb19-esphome-card-editor";
import { canPressButton, createDefaultCardConfig, entityBelongsToDevice, registryEntities } from "./utils/device-discovery";
import { cardStyles } from "./styles";
import type {
  ActiveEffect,
  AvailableActions,
  CardUiConfig,
  Cb19GateCardConfig,
  ControlName,
  GateEntities,
  GateStatus,
} from "./types";
import { buildEntities } from "./utils/entities";
import { computeAvailableActions, computeGateStatus } from "./utils/state";
import { renderGateSvg } from "./gate-svg";
import { resolveUiConfig } from "./utils/ui-config";

@customElement("cb19-esphome-card")
export class Cb19GateCard extends LitElement {
  @property({ attribute: false }) public hass: any;
  @property({ attribute: false }) public preview = false;
  @state() private _config?: Cb19GateCardConfig;
  @state() private _ui: CardUiConfig = resolveUiConfig({
    type: "custom:cb19-esphome-card",
    controller: "cb19_gate",
  });

  static styles = [cardStyles];

  static getConfigElement() {
    return document.createElement("cb19-esphome-card-editor");
  }

  static getStubConfig(hass: any) {
    return createDefaultCardConfig(hass);
  }

  public setConfig(config: Cb19GateCardConfig): void {

    const motor1Side = config.motor1_side === "right" ? "right" : "left";

    this._config = {
      show_debug: false,
      settings_action: "device_page",
      ...config,
      motor1_side: motor1Side,
    };

    this._ui = resolveUiConfig(this._config);
  }

  public getCardSize(): number {
    return 2;
  }

  public getGridOptions() {
    return {
      columns: "full",
      min_columns: 3,
    };
  }

  private get _entities(): GateEntities | null {
    if (!this._config) {
      return null;
    }
    const entities = buildEntities(this._config);
    // A selected device is authoritative. Never display or invoke an entity
    // known to belong to another device, even after an entity ID is recycled.
    if (this._config.device_id && this.hass?.entities) {
      for (const key of Object.keys(entities) as (keyof GateEntities)[]) {
        if (entities[key] && !entityBelongsToDevice(this.hass, entities[key], this._config.device_id)) entities[key] = "";
      }
    }
    return entities;
  }

  private _wrapperStyle() {
    return [
      `--cb19-card-padding: ${this._ui.padding.card}`,
      `--cb19-visual-padding: ${this._ui.padding.visual}`,
      `--cb19-controls-top: ${this._ui.padding.controls_top}`,
      `--cb19-header-bottom: ${this._ui.padding.header_bottom}`,
      `--cb19-content-gap: ${this._ui.padding.content_gap}`,
    ].join("; ");
  }

  private _pressButton(entityId: string): void {
    if (!this._canPress(entityId)) {
      return;
    }

    this.hass.callService("button", "press", {
      entity_id: entityId,
    });
  }

  private _canPress(entityId: string): boolean {
    return !!this._config && canPressButton(this.hass, this._config, entityId, this.preview);
  }

  private _formatPercent(value: number | null): string {
    return value === null ? "–" : `${value.toFixed(0)}%`;
  }

  private _buttonStyle(action: ControlName): string {
    const t = this._ui.icon_tune;

    const x =
      (t.x ?? 0) +
      (action === "open"
        ? t.open_x
        : action === "stop"
          ? t.stop_x
          : action === "close"
            ? t.close_x
            : t.pedestrian_x);

    const y =
      (t.y ?? 0) +
      (action === "open"
        ? t.open_y
        : action === "stop"
          ? t.stop_y
          : action === "close"
            ? t.close_y
            : t.pedestrian_y);

    return [
      `--cb19-button-default-bg: ${this._ui.colors.button_default[action]}`,
      `--cb19-button-active-bg: ${this._ui.colors.button_active[action]}`,
      `--cb19-button-available-bg: ${this._ui.colors.button_available[action]}`,
      `--cb19-icon-default-color: ${this._ui.colors.icon_default[action]}`,
      `--cb19-icon-active-color: ${this._ui.colors.icon_active[action]}`,
      `--cb19-active-color: ${this._ui.colors.button_active[action]}`,
      `--cb19-icon-available-color: ${this._ui.colors.icon_available[action]}`,
      `--cb19-icon-x: ${x}px`,
      `--cb19-icon-y: ${y}px`,
    ].join("; ");
  }

  private _buttonClasses(
    action: ControlName,
    active: boolean,
    available: boolean
  ): string {
    const classes = ["icon-btn", action];

    if (available) {
      classes.push("is-available");
      if (this._ui.controls.available_action_tint) {
        classes.push("tint-enabled");
      }
    }

    if (active) {
      classes.push("is-active");
      const effect = this._ui.effects.active_action as ActiveEffect;
      classes.push(`effect-${effect}`);
    }

    return classes.join(" ");
  }

  private _renderSettingsButton(entities: GateEntities) {
    const position = this._ui.header.settings_button_position;
    const enabled = this._ui.settings_button.enabled && this._config?.settings_action !== false && position !== "none";
    const headerWantsButton = enabled && this._ui.header.enabled && position === "header";
    const graphicWantsButton = enabled && !headerWantsButton;

    return {
      header: headerWantsButton
        ? html`
            <button
              class="settings-btn"
              title="Settings"
              ?disabled=${this.preview}
              @click=${() => this._openSettings(entities)}
            >
              <ha-icon icon="mdi:cog"></ha-icon>
            </button>
          `
        : nothing,
      graphic: graphicWantsButton
        ? html`
            <button
              class="settings-btn"
              title="Settings"
              ?disabled=${this.preview}
              @click=${() => this._openSettings(entities)}
            >
              <ha-icon icon="mdi:cog"></ha-icon>
            </button>
          `
        : nothing,
    };
  }

  private _renderHeader(status: GateStatus, entities: GateEntities) {
    if (!this._ui.header.enabled) {
      return nothing;
    }

    const settings = this._renderSettingsButton(entities) as {
      header: unknown;
      graphic: unknown;
    };

    return html`
      <div class="header-row">
        <div class="header-main">
          <div class="header-title">${this._ui.header.title}</div>
          <div class="header-meta">
            ${this._ui.header.show_state
              ? html`<span>${status.label}</span>`
              : nothing}
            ${this._ui.header.show_state && this._ui.header.show_position
              ? html`<span>•</span>`
              : nothing}
            ${this._ui.header.show_position
              ? html`<span>${this._formatPercent(status.position)}</span>`
              : nothing}
          </div>
        </div>
        ${settings.header as any}
      </div>
    `;
  }

  private _renderOverlayFlags(status: GateStatus) {
    const flags = [];

    if (status.photocell) {
      flags.push(html`
        <div class="flag warn">
          <ha-icon icon="mdi:laser"></ha-icon>
          <span>Photocell</span>
        </div>
      `);
    }

    if (status.obstruction) {
      flags.push(html`
        <div class="flag error">
          <ha-icon icon="mdi:alert-octagon"></ha-icon>
          <span>Obstruction</span>
        </div>
      `);
    }

    if (!flags.length) {
      return nothing;
    }

    return html`
      <div class="overlay-badges">
        <div class="overlay-badges-inner">
          ${flags}
        </div>
      </div>
    `;
  }

  private _renderMeta(status: GateStatus) {
    return html`
      <div class="meta-row">
        <div class="meta-state">${status.label}</div>
        <div class="meta-separator">•</div>
        <div class="meta-position">${this._formatPercent(status.position)}</div>
      </div>
    `;
  }

  private _renderTextPanel(status: GateStatus, settings: unknown = nothing) {
    return html`
      <div class="text-panel">
        <div class="text-panel-main">${status.label}</div>
        ${settings}
        <div class="text-panel-sub">
          Position: ${this._formatPercent(status.position)} · M1:
          ${this._formatPercent(status.motor1Position)} · M2:
          ${this._formatPercent(status.motor2Position)}
        </div>
      </div>
    `;
  }

  private _renderControls(
    entities: GateEntities,
    status: GateStatus,
    available: AvailableActions
  ) {
    if (!this._ui.controls.enabled) {
      return nothing;
    }

    const rawState = status.rawState.trim().toLowerCase();

    const openActive = status.moving && rawState === "opening";
    const closeActive = status.moving && rawState === "closing";
    const pedActive = status.moving && rawState === "pedopening";
    const stopActive = status.moving || status.manualStop || status.obstruction;

    const showPedestrian =
      this._ui.controls.show_pedestrian === "auto"
        ? status.pedestrianEnabled
        : !!this._ui.controls.show_pedestrian;

    const visibleCount = [
      this._ui.controls.show_open,
      this._ui.controls.show_stop,
      this._ui.controls.show_close,
      showPedestrian,
    ].filter(Boolean).length;

    if (!visibleCount) return nothing;

    return html`
      <div class="controls-wrap">
        <div
          class="controls"
          style=${`grid-template-columns: repeat(${visibleCount}, minmax(0, 1fr));`}
        >
          ${this._ui.controls.show_open
            ? html`
                <button
                  class=${this._buttonClasses(
                    "open",
                    openActive,
                    available.open
                  )}
                  style=${this._buttonStyle("open")}
                  title="Open"
                  ?disabled=${!this._canPress(entities.openButton)}
                  @click=${() => this._pressButton(entities.openButton)}
                >
                  <ha-icon icon=${this._ui.icons.open}></ha-icon>
                </button>
              `
            : nothing}

          ${this._ui.controls.show_stop
            ? html`
                <button
                  class=${this._buttonClasses(
                    "stop",
                    stopActive,
                    available.stop
                  )}
                  style=${this._buttonStyle("stop")}
                  title="Stop"
                  ?disabled=${!this._canPress(entities.stopButton)}
                  @click=${() => this._pressButton(entities.stopButton)}
                >
                  <ha-icon icon=${this._ui.icons.stop}></ha-icon>
                </button>
              `
            : nothing}

          ${this._ui.controls.show_close
            ? html`
                <button
                  class=${this._buttonClasses(
                    "close",
                    closeActive,
                    available.close
                  )}
                  style=${this._buttonStyle("close")}
                  title="Close"
                  ?disabled=${!this._canPress(entities.closeButton)}
                  @click=${() => this._pressButton(entities.closeButton)}
                >
                  <ha-icon icon=${this._ui.icons.close}></ha-icon>
                </button>
              `
            : nothing}

          ${showPedestrian
            ? html`
                <button
                  class=${this._buttonClasses(
                    "pedestrian",
                    pedActive,
                    available.pedestrian
                  )}
                  style=${this._buttonStyle("pedestrian")}
                  title="Pedestrian Open"
                  ?disabled=${!this._canPress(entities.pedestrianButton)}
                  @click=${() => this._pressButton(entities.pedestrianButton)}
                >
                  <ha-icon icon=${this._ui.icons.pedestrian}></ha-icon>
                </button>
              `
            : nothing}
        </div>
      </div>
    `;
  }

  private _renderDebug(entities: GateEntities, status: GateStatus) {
    return html`
      <div class="debug-box">
        <div><strong>Controller:</strong> ${this._config?.controller}</div>
        <div><strong>Motor1 side:</strong> ${this._config?.motor1_side}</div>
        <div><strong>View mode:</strong> ${this._ui.view_mode}</div>
        <div><strong>Gate state entity:</strong> ${entities.gateState}</div>
        <div><strong>Gate position entity:</strong> ${entities.gatePosition}</div>
        <div><strong>Motor1 position entity:</strong> ${entities.motor1Position}</div>
        <div><strong>Motor2 position entity:</strong> ${entities.motor2Position}</div>
        <div><strong>Pedestrian mode entity:</strong> ${entities.pedestrianMode}</div>
        <div><strong>Pedestrian enabled:</strong> ${status.pedestrianEnabled ? "yes" : "no"}</div>
        <div><strong>Last ACK:</strong> ${status.lastAck || "-"}</div>
        <div><strong>Raw state:</strong> ${status.rawState || "-"}</div>
      </div>
    `;
  }

  private _openSettings(entities: GateEntities): void {
    if (!this._config || !this.hass || this.preview) {
      return;
    }

    const action = this._config.settings_action;
    if (action === false) {
      return;
    }

    if (action === "more_info") {
      const entityId = this._config.settings_entity || entities.pedestrianMode;
      if (!entityId) return;
      this.dispatchEvent(new CustomEvent("hass-more-info", {
        bubbles: true, composed: true, detail: { entityId },
      }));
      return;
    }

    const lookup = this._config.settings_device_entity || entities.gateState || entities.pedestrianMode;
    const device = this._config.device_id || registryEntities(this.hass).find(e => e.entity_id === lookup)?.device_id;
    const path = this._config.settings_path || (device ? `/config/devices/device/${encodeURIComponent(device)}` : "");
    if (path && path.startsWith("/") && !path.startsWith("//")) {
      window.history.pushState(null, "", path);
      window.dispatchEvent(new Event("location-changed"));
    } else {
      console.warn("CB19 Gate Card: no valid settings path or device is configured.");
    }
  }

  protected render() {
    if (!this._config) {
      return html``;
    }

    const entities = this._entities;
    if (!entities) {
      return html``;
    }

    const status = computeGateStatus(this.hass, entities);
    const missing = this._config && Object.entries(entities).filter(([,id])=>!id || !this.hass?.states?.[id] || this.hass.states[id].state === "unavailable").map(([key])=>key);
    const unconfigured = !this._config.controller && !this._config.device_id && !Object.values(this._config.entities??{}).some(Boolean);
    const available = computeAvailableActions(status);
    const settings = this._renderSettingsButton(entities) as {
      header: unknown;
      graphic: unknown;
    };

    return html`
      <ha-card>
        <div class="wrapper" style=${this._wrapperStyle()}>
          ${this._renderHeader(status, entities)}
          ${unconfigured ? html`<div class="connection-warning">Select a CB19 device or configure its entity prefix.</div>` : nothing}

          ${this._ui.view_mode === "text"
            ? this._renderTextPanel(status, settings.graphic)
            : html`
                <div class="visual-box">
                  ${renderGateSvg(status, this._config.motor1_side ?? "left",this._ui.graphic)}
                  ${this._renderOverlayFlags(status)}
                  ${settings.graphic as any}
                </div>
                ${this._ui.view_mode === "hybrid"
                  ? this._renderTextPanel(status)
                  : this._renderMeta(status)}
              `}

          ${this._renderControls(entities, status, available)}
          ${!unconfigured && missing?.length ? html`<div class="connection-warning" title=${missing.join(", ")}>${missing.length} CB19 entities missing or unavailable</div>` : nothing}
          ${this._config.show_debug ? this._renderDebug(entities, status) : nothing}
        </div>
      </ha-card>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "cb19-esphome-card": Cb19GateCard;
  }
}
const cards = ((window as any).customCards ??= []);
if (!cards.some((entry: any) => entry.type === "cb19-esphome-card")) {
  cards.push({
    type: "cb19-esphome-card",
    name: "CB19 ESPHome Card",
    description: "Dual-wing CB19 gate controller with a visual configuration editor",
    preview: true,
    documentationURL: "https://github.com/szokezoltan95/CB19-esphome-card",
  });
}
