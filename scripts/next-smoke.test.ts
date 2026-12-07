import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { componentExports } from "./check-parity.ts";

const root = join(import.meta.dirname, "..");
const read = (path: string) => readFileSync(join(root, path), "utf8");

describe("Next.js server-components fixture", () => {
  // Components whose props cannot cross the server/client boundary (class instances, functions) render from this client wrapper.
  const clientOnly = read("apps/next-smoke/app/client-only-props.tsx");
  const page = read("apps/next-smoke/app/page.tsx");
  const exported = componentExports(read("packages/react/src/index.ts"));

  it("finds the web exports", () => expect(exported.length).toBeGreaterThan(100));
  it.each(exported)("renders %s", (name) => expect(page + clientOnly).toMatch(new RegExp(`<${name}[\\s/>]`)));
  it("renders from a server component", () => expect(page).not.toMatch(/^\s*["']use client["']/));
  it("keeps the client wrapper a client component", () => expect(clientOnly).toMatch(/^\s*["']use client["']/));
});
