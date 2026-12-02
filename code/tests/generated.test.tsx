// Every generated component (scripts/figma/gen.py) renders with its defaults and passes axe-core.
import { describe, expect, it, afterEach } from "vitest";
import { render, cleanup } from "@testing-library/react";
import axe from "axe-core";
import * as React from "react";
import * as One from "../react";

afterEach(cleanup);
import { names } from "./generated/names";

describe("generated components render with defaults and have no axe violations", () => {
  for (const n of names) it(n, async () => {
    const C = (One as unknown as Record<string, React.ComponentType>)[n];
    expect(C, `${n} is exported`).toBeTruthy();
    const { container } = render(<C />);
    expect(container.innerHTML.length).toBeGreaterThan(0);
    const r = await axe.run(container, { rules: { "color-contrast": { enabled: false }, region: { enabled: false } } });
    expect(r.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
});
