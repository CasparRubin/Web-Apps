import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Button } from "./button";

describe("Button", () => {
  it("stays a link for assistive technology when it renders one", () => {
    render(
      <Button nativeButton={false} render={<a href="/pdf" />}>
        Open PDF Tools
      </Button>
    );
    expect(screen.getByRole("link", { name: "Open PDF Tools" })).toBeVisible();
    expect(screen.queryByRole("button")).toBeNull();
  });
});
