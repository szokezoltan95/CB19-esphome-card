import type { Cb19GateCardConfig, GateEntitiesConfig } from "../types";
import { ENTITY_ROLES, ROLE_KEYS } from "./entities";

export interface RegistryEntity {
  entity_id: string;
  device_id?: string | null;
  platform?: string;
  name?: string | null;
  original_name?: string | null;
  unique_id?: string;
  disabled_by?: string | null;
}
export interface RegistryDevice {
  id: string;
  name?: string | null;
  name_by_user?: string | null;
  manufacturer?: string | null;
  model?: string | null;
  identifiers?: [string, string][];
}
export interface Candidate {
  id: string;
  name: string;
  controller: string;
  entities: Partial<GateEntitiesConfig>;
  matched: number;
}
export function normalize(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}
export function registryEntities(hass: any): RegistryEntity[] {
  return Object.entries(hass?.entities ?? {}).map(([id, entry]) => ({
    ...(entry as RegistryEntity), entity_id: (entry as RegistryEntity).entity_id ?? id,
  }));
}
export function registryDevices(hass: any): RegistryDevice[] {
  return Object.entries(hass?.devices ?? {}).map(([id, entry]) => ({
    ...(entry as RegistryDevice), id: (entry as RegistryDevice).id ?? id,
  }));
}
function suffixMatch(name: string, alias: string) {
  return name === alias || name.endsWith("_" + alias);
}
export function matchScore(entry: RegistryEntity, key: keyof GateEntitiesConfig, hass?: any) {
  const [, domain, ...aliases] = ENTITY_ROLES[key];
  if (!entry.entity_id.startsWith(domain + ".") || entry.disabled_by) return 0;
  let score = 0;
  for (const alias of aliases) {
    const objectId = normalize(entry.entity_id.split(".")[1] ?? "").replace(/_\d+$/, "");
    const original = normalize(entry.original_name ?? "");
    const name = normalize(entry.name ?? "");
    const friendly = normalize(hass?.states?.[entry.entity_id]?.attributes?.friendly_name ?? "");
    if (original === alias) score = Math.max(score, 100);
    if (suffixMatch(objectId, alias)) score = Math.max(score, 80);
    if (suffixMatch(original, alias)) score = Math.max(score, 70);
    if (suffixMatch(name, alias) || suffixMatch(friendly, alias)) score = Math.max(score, 60);
    if (suffixMatch(normalize(entry.unique_id ?? ""), alias)) score = Math.max(score, 50);
  }
  // "Pedestrian Open" must never be treated as the main Open button.
  if (key === "open_button" && [entry.entity_id, entry.original_name, entry.name,
      entry.unique_id, hass?.states?.[entry.entity_id]?.attributes?.friendly_name]
      .some(v => normalize(v ?? "").includes("pedestrian_open"))) return 0;
  return score;
}

export function discoverDevices(hass: any, entries = registryEntities(hass), devices = registryDevices(hass)): Candidate[] {
  const grouped = new Map<string, RegistryEntity[]>();
  for (const entry of entries) {
    if (!entry.device_id || entry.disabled_by || (entry.platform && entry.platform !== "esphome")) continue;
    const group = grouped.get(entry.device_id) ?? [];
    group.push(entry);
    grouped.set(entry.device_id, group);
  }
  const result: Candidate[] = [];
  for (const [id, group] of grouped) {
    const device = devices.find(d => d.id === id);
    // There is no dedicated model marker in the firmware. Require ESPHome evidence
    // and a distinctive combination, not a device name or a single generic sensor.
    if (!group.some(e => e.platform === "esphome") &&
        !device?.identifiers?.some(([integration]) => integration === "esphome")) continue;
    const mapping: Partial<GateEntitiesConfig> = {};
    for (const role of ROLE_KEYS) {
      const scored = group.map(e => ({ e, score: matchScore(e, role, hass) }))
        .filter(e => e.score > 0).sort((a,b) => b.score - a.score);
      if (scored.length && (scored.length === 1 || scored[0].score > scored[1].score)) {
        mapping[role] = scored[0].e.entity_id;
      }
    }
    // A single entity must not be assigned to more than one role.
    for (const key of ROLE_KEYS) {
      if (mapping[key] && ROLE_KEYS.some(other => other !== key && mapping[other] === mapping[key])) {
        const duplicate = mapping[key];
        for (const k of ROLE_KEYS) if (mapping[k] === duplicate) delete mapping[k];
      }
    }
    const matched = Object.keys(mapping).length;
    const distinctive = mapping.gate_state && (mapping.motor1_position || mapping.motor2_position || mapping.pedestrian_mode ||
      (mapping.gate_position && mapping.open_button && mapping.close_button && mapping.stop_button && mapping.pedestrian_button));
    if (!distinctive || matched < 5) continue;
    const controller = mapping.gate_state!.split(".")[1].replace(/_gate_state(?:_\d+)?$/, "") || "cb19_gate";
    result.push({ id, name: device?.name_by_user || device?.name || controller, controller, entities: mapping, matched });
  }
  return result.sort((a,b) => a.name.localeCompare(b.name) || a.id.localeCompare(b.id));
}

export function configForDevice(config: Cb19GateCardConfig, device: Candidate): Cb19GateCardConfig {
  const unknown = Object.fromEntries(Object.entries(config.entities ?? {}).filter(([key]) => !ROLE_KEYS.includes(key as keyof GateEntitiesConfig)));
  // Device switching deliberately replaces recognised roles; unknown YAML keys survive.
  return { ...config, device_id: device.id, controller: device.controller,
    entities: { ...unknown, ...device.entities } };
}

export function createDefaultCardConfig(hass: any): Omit<Cb19GateCardConfig, "type"> {
  const devices = discoverDevices(hass);
  // A unique candidate may be suggested; multiple gates require explicit selection.
  return devices.length === 1 ? { device_id: devices[0].id, controller: devices[0].controller,
    entities: { ...devices[0].entities } } : { controller: "" };
}

export function entityBelongsToDevice(hass: any, entityId: string, deviceId: string): boolean {
  const entry = hass?.entities?.[entityId];
  if (entry?.device_id !== undefined) return entry.device_id === deviceId && !entry.disabled_by;
  return registryEntities(hass).some(e => e.entity_id === entityId && e.device_id === deviceId && !e.disabled_by);
}

export function canPressButton(hass: any, config: Cb19GateCardConfig, entityId: string, preview = false): boolean {
  if (preview || !entityId.startsWith("button.")) return false;
  const state = hass?.states?.[entityId];
  if (!state || state.state === "unavailable") return false;
  // Button states can legitimately be "unknown" before first press.
  return !config.device_id || entityBelongsToDevice(hass, entityId, config.device_id);
}
