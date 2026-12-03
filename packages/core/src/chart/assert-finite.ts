import { expect } from "vitest";

/** Test helper: every number reachable from `value` is finite (react-native-svg draws garbage on NaN). */
export function assertFinite(value: unknown, path = "layout"): void {
  if (typeof value === "number") {
    expect(Number.isFinite(value), `${path} is ${value}`).toBe(true);
  } else if (Array.isArray(value)) {
    value.forEach((v, i) => assertFinite(v, `${path}[${i}]`));
  } else if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) assertFinite(v, `${path}.${k}`);
  } else if (typeof value === "string") {
    expect(value, `${path} contains NaN`).not.toMatch(/NaN|Infinity|undefined/);
  }
}
