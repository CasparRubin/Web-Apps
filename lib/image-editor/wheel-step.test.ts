import { describe, expect, it } from "vitest";

import { stepSliderValue, wheelSteps } from "./wheel-step";

describe("wheelSteps", () => {
  it("counts one mouse wheel notch as one step, up being positive", () => {
    expect(wheelSteps(0, -100, 0)).toEqual({ steps: 1, travel: 0 });
    expect(wheelSteps(0, 100, 0)).toEqual({ steps: -1, travel: 0 });
    expect(wheelSteps(0, -3, 1)).toEqual({ steps: 1, travel: 0 });
  });

  it("adds up small trackpad movements and starts over on a new direction", () => {
    expect(wheelSteps(0, -25, 0)).toEqual({ steps: 0, travel: -25 });
    expect(wheelSteps(-25, -25, 0)).toEqual({ steps: 1, travel: 0 });
    expect(wheelSteps(-25, 10, 0)).toEqual({ steps: 0, travel: 10 });
  });
});

describe("stepSliderValue", () => {
  it("steps within the slider range without float noise", () => {
    expect(stepSliderValue(5, 1, { min: 2, max: 100, step: 1 })).toBe(6);
    expect(stepSliderValue(2, -1, { min: 2, max: 100, step: 1 })).toBe(2);
    expect(stepSliderValue(100, 1, { min: 2, max: 100, step: 1 })).toBe(100);
    expect(stepSliderValue(0.55, 1, { min: 0.1, max: 0.9, step: 0.05 })).toBe(
      0.6
    );
  });
});
