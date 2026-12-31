import type { Cb19GateCardConfig, GateEntities, GateEntitiesConfig } from "../types";

export const ENTITY_ROLES = {
  gate_position: ["gatePosition", "sensor", "gate_position"],
  motor1_position: ["motor1Position", "sensor", "motor1_position", "motor_1_position"],
  motor2_position: ["motor2Position", "sensor", "motor2_position", "motor_2_position"],
  gate_state: ["gateState", "sensor", "gate_state"],
  last_ack: ["lastAck", "sensor", "last_ack"],
  moving: ["moving", "binary_sensor", "moving"],
  fully_opened: ["fullyOpened", "binary_sensor", "fully_opened"],
  fully_closed: ["fullyClosed", "binary_sensor", "fully_closed"],
  ped_opened: ["pedOpened", "binary_sensor", "ped_opened", "pedestrian_opened"],
  manual_stop: ["manualStop", "binary_sensor", "manual_stop"],
  photocell: ["photocell", "binary_sensor", "photocell", "photocell_active"],
  obstruction: ["obstruction", "binary_sensor", "obstruction", "obstruction_active"],
  pedestrian_mode: ["pedestrianMode", "select", "fc_pedestrian_mode", "fc"],
  open_button: ["openButton", "button", "open"],
  close_button: ["closeButton", "button", "close"],
  stop_button: ["stopButton", "button", "stop"],
  pedestrian_button: ["pedestrianButton", "button", "pedestrian_open"],
} as const satisfies Record<keyof GateEntitiesConfig, readonly [keyof GateEntities, string, string, ...string[]]>;

export const ROLE_KEYS = Object.keys(ENTITY_ROLES) as (keyof GateEntitiesConfig)[];

export function buildEntities(config: Cb19GateCardConfig): GateEntities {
  const result = {} as GateEntities;
  for (const key of ROLE_KEYS) {
    const [target, domain, suffix] = ENTITY_ROLES[key];
    // Device mode uses only explicit, verified mappings. Never guess a missing button.
    result[target] = config.entities?.[key] ??
      (config.device_id || !config.controller ? "" : `${domain}.${config.controller}_${suffix}`);
  }
  return result;
}
