import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { MobileMenu, MobileMenuClose, MobileMenuTrigger } from "./index";

it("blocks disabled slotted triggers and close controls before child activation", () => {
  const activate = vi.fn();
  const change = vi.fn();
  render(
    <MobileMenu defaultOpen onOpenChange={change}>
      <MobileMenuTrigger disabled asChild><a href="#open" onClick={activate} tabIndex={0}>Open</a></MobileMenuTrigger>
      <MobileMenuClose disabled asChild><a href="#close" onClick={activate}>Close</a></MobileMenuClose>
    </MobileMenu>,
  );
  for (const link of screen.getAllByRole("link")) {
    expect(link).toHaveAttribute("aria-disabled", "true");
    expect(link).toHaveAttribute("tabindex", "-1");
    fireEvent.click(link);
  }
  expect(activate).not.toHaveBeenCalled();
  expect(change).not.toHaveBeenCalled();
});
