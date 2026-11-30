import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { Stack } from "./stack";
import { Inline } from "./inline";
import { Flex } from "./flex";
import { Box } from "./box";
import { Spacer } from "./spacer";
import { AspectRatio } from "./aspect-ratio";
import { IconButton } from "./icon-button";
import { EmptyState, EmptyStateIcon, EmptyStateTitle } from "./empty-state";

it("uses layout defaults, responsive tokens and inline style overrides", () => {
  const ref = createRef<HTMLUListElement>();
  render(<Stack data-testid="stack" as="ul" ref={ref} gap={{ sm: "lg" }} className="custom" style={{ gap: "9px" }}>
    <li><Inline data-testid="inline" reverse>
      <Flex data-testid="nested">A</Flex>
    </Inline></li>
  </Stack>);
  const stack = screen.getByTestId("stack");
  const inline = screen.getByTestId("inline");
  expect(stack).toBe(ref.current);
  expect(stack).toHaveClass("custom");
  expect(stack).toHaveStyle({ gap: "9px" });
  expect(stack.style.getPropertyValue("--sw-flex-direction-base")).toBe("column");
  expect(stack.style.getPropertyValue("--sw-flex-gap-sm")).toContain("5 * var(--sw-spacing-unit");
  expect(inline.style.getPropertyValue("--sw-flex-direction-base")).toBe("row-reverse");
  expect(inline.style.getPropertyValue("--sw-flex-wrap-base")).toBe("wrap");
  expect(screen.getByTestId("nested").style.getPropertyValue("--sw-flex-gap-sm")).toBe("0px");
});

it("server renders neutral Box, fixed Spacer, AspectRatio, and semantic EmptyState", () => {
  const html = renderToString(<Box as="section" padding="md" maxWidth="30rem">
    <Spacer size="12px" />
    <AspectRatio ratio="16 / 9"><img src="/example.png" alt="Example" /></AspectRatio>
    <EmptyState><EmptyStateIcon>◇</EmptyStateIcon><EmptyStateTitle as="h3">No matches</EmptyStateTitle></EmptyState>
  </Box>);
  expect(html).toContain("<section");
  expect(html).toContain("max-width:30rem");
  expect(html).toContain('aria-hidden="true"');
  expect(html).toContain("flex:0 0 12px");
  expect(html).toContain("aspect-ratio:16 / 9");
  expect(html).toMatch(/<h3[^>]+>No matches<\/h3>/);
});

it("preserves IconButton names, loading, disabled behavior, and slotted refs", () => {
  const click = vi.fn();
  const ref = createRef<HTMLAnchorElement>();
  render(<>
    <IconButton aria-label="Save" loading onClick={click}>★</IconButton>
    <IconButton aria-label="Remove" disabled onClick={click}>×</IconButton>
    <IconButton aria-labelledby="open-label" asChild ref={ref}><a href="/projects"><span id="open-label">Open projects</span></a></IconButton>
  </>);
  for (const name of ["Save", "Remove"]) {
    const button = screen.getByRole("button", { name });
    expect(button).toBeDisabled();
    fireEvent.click(button);
  }
  expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute("aria-busy", "true");
  expect(screen.getByRole("link", { name: "Open projects" })).toBe(ref.current);
  expect(click).not.toHaveBeenCalled();
});
