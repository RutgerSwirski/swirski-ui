import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CursorProvider } from "./CursorProvider";

describe("CursorProvider", () => {
  it("publishes custom cursor variables for the supported interaction states", () => {
    render(
      <CursorProvider data-testid="provider" storageKey={false}>
        <button type="button">Hover me</button>
      </CursorProvider>,
    );

    const provider = screen.getByTestId("provider");

    expect(document.body).toHaveAttribute("data-swirski-cursor", "bolt");
    expect(provider.style.getPropertyValue("--swirski-cursor-grab")).toContain(
      "grab",
    );
    expect(
      provider.style.getPropertyValue("--swirski-cursor-grabbing"),
    ).toContain("grabbing");
    expect(
      provider.style.getPropertyValue("--swirski-cursor-disabled"),
    ).toContain("not-allowed");
    expect(
      provider.style.getPropertyValue("--swirski-cursor-not-allowed"),
    ).toContain("not-allowed");
    expect(
      provider.style.getPropertyValue("--swirski-cursor-progress"),
    ).toContain("progress");
  });

  it("switches pressed state for panning targets without overriding text input", () => {
    render(
      <CursorProvider data-testid="provider" storageKey={false}>
        <button type="button">Press me</button>
        <div data-cursor="pan" data-testid="pan-surface">
          <button type="button">Nested action</button>
        </div>
        <div data-cursor="disabled" data-testid="disabled-surface">
          Locked
        </div>
        <input aria-label="Title" />
      </CursorProvider>,
    );

    const provider = screen.getByTestId("provider");

    fireEvent.pointerDown(screen.getByTestId("pan-surface"), {
      pointerType: "mouse",
    });
    expect(provider).toHaveAttribute(
      "data-swirski-cursor-pressed-state",
      "grabbing",
    );

    fireEvent.pointerUp(window);
    expect(provider).not.toHaveAttribute("data-swirski-cursor-pressed-state");

    fireEvent.pointerDown(screen.getByRole("button", { name: "Press me" }), {
      pointerType: "mouse",
    });
    expect(provider).toHaveAttribute(
      "data-swirski-cursor-pressed-state",
      "active",
    );

    fireEvent.pointerUp(window);
    fireEvent.pointerDown(
      screen.getByRole("button", { name: "Nested action" }),
      {
        pointerType: "mouse",
      },
    );
    expect(provider).toHaveAttribute(
      "data-swirski-cursor-pressed-state",
      "active",
    );

    fireEvent.pointerUp(window);
    fireEvent.pointerDown(screen.getByRole("textbox", { name: "Title" }), {
      pointerType: "mouse",
    });
    expect(provider).not.toHaveAttribute("data-swirski-cursor-pressed-state");

    fireEvent.pointerDown(screen.getByTestId("disabled-surface"), {
      pointerType: "mouse",
    });
    expect(provider).not.toHaveAttribute("data-swirski-cursor-pressed-state");
  });
});

it("keeps the active body cursor when providers unmount out of order", () => {
  document.body.setAttribute("data-swirski-cursor", "host");
  document.body.style.setProperty("--swirski-cursor", "crosshair", "important");
  const { rerender, unmount } = render(<>
    <CursorProvider key="one" cursor="bolt" storageKey={false}>First</CursorProvider>
    <CursorProvider key="two" cursor="sticker" storageKey={false}>Second</CursorProvider>
  </>);
  try {
    const active = document.body.getAttribute("data-swirski-cursor");
    expect(active).not.toBe("bolt");
    rerender(<CursorProvider key="two" cursor="sticker" storageKey={false}>Second</CursorProvider>);
    expect(document.body).toHaveAttribute("data-swirski-cursor", active);
    unmount();
    expect(document.body).toHaveAttribute("data-swirski-cursor", "host");
    expect(document.body.style.getPropertyValue("--swirski-cursor")).toBe("crosshair");
    expect(document.body.style.getPropertyPriority("--swirski-cursor")).toBe("important");
  } finally {
    document.body.removeAttribute("data-swirski-cursor");
    document.body.style.removeProperty("--swirski-cursor");
  }
});
