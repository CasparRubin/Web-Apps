import { act, renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { createBorderElement } from "@/lib/image-editor/editor-reducer";

import { useEditorState } from "./use-editor-state";

describe("useEditorState", () => {
  it("undoes one drag at a time when each drag starts with a selection", () => {
    const { result } = renderHook(() => useEditorState());
    const border = createBorderElement(0, 0, 100, 50);
    const currentX = () => {
      const [element] = result.current.state.elements;
      return element?.type === "border" ? element.x : null;
    };
    const drag = (...positions: number[]) => {
      act(() => result.current.select(border.id));
      for (const x of positions) {
        act(() =>
          result.current.dispatch({
            type: "UPDATE_ELEMENT",
            id: border.id,
            patch: { x, y: 0 },
          })
        );
      }
    };

    act(() =>
      result.current.dispatch({ type: "ADD_ELEMENT", element: border })
    );
    drag(5, 10);
    drag(15, 20);
    expect(currentX()).toBe(20);

    act(() => result.current.undo());
    expect(currentX()).toBe(10);
    act(() => result.current.undo());
    expect(currentX()).toBe(0);
  });
});
