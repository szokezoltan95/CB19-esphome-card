import type { Cb19GateCardConfig } from "../types";

export function getPath(object: any, path: string): any {
  return path.split(".").reduce((o, key) => o?.[key], object);
}

// Preserve unrecognised YAML, sibling properties and explicit false/0.
export function setPath(config: Cb19GateCardConfig, path: string, value: unknown): Cb19GateCardConfig {
  const parts = path.split(".");
  function update(object: any, index: number): any {
    const result = { ...object };
    const key = parts[index];
    if (index === parts.length - 1) {
      if (value === undefined) delete result[key];
      else result[key] = value;
    } else {
      const child = update(result[key] ?? {}, index + 1);
      if (!Object.keys(child).length) delete result[key];
      else result[key] = child;
    }
    return result;
  }
  return update(config, 0);
}
