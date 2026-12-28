import { describe, expect, it } from "vitest";

import { extendPageOrder } from "./page-order";

describe("extendPageOrder", () => {
  it("numbers the first pages in sequence", () => {
    expect(extendPageOrder([], 3)).toEqual([1, 2, 3]);
  });

  it("keeps the user's order when pages are added", () => {
    expect(extendPageOrder([3, 1, 2], 5)).toEqual([3, 1, 2, 4, 5]);
  });

  it("starts over when pages are removed", () => {
    expect(extendPageOrder([3, 1, 2], 2)).toEqual([1, 2]);
  });
});
