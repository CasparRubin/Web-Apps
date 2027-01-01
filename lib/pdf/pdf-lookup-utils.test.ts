import { expect, it } from "vitest";

import { createPageMap, selectMergeSources } from "./pdf-lookup-utils";

it("selects only sources needed for reordered pages and leaves missing pages for the worker", () => {
  const map = createPageMap([
    { id: "a", fileId: "keep", originalPageNumber: 1, unifiedPageNumber: 1 },
    { id: "b", fileId: "keep", originalPageNumber: 2, unifiedPageNumber: 2 },
    { id: "c", fileId: "omit", originalPageNumber: 1, unifiedPageNumber: 3 },
  ]);
  const order = [2, 99, 1];
  const { pages, fileIds } = selectMergeSources(order, map);
  expect([...fileIds]).toEqual(["keep"]);
  expect(pages).toEqual([
    { fileId: "keep", originalPageNumber: 2, unifiedPageNumber: 2 },
    { fileId: "keep", originalPageNumber: 1, unifiedPageNumber: 1 },
  ]);
  expect(order).toEqual([2, 99, 1]);
});
