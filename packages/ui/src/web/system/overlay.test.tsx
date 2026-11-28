import { useRef } from "react";
import { fireEvent, render } from "@testing-library/react";
import { createPortal } from "react-dom";
import { expect, it, vi } from "vitest";
import { useModalOverlay } from "./overlay";

it("isolates dismissal, inertness, scroll lock and focus restoration per owner document", () => {
  const frame = document.body.appendChild(document.createElement("iframe"));
  const owner = frame.contentDocument!;
  const prior = owner.body.appendChild(owner.createElement("button"));
  owner.body.style.overflow = "scroll";
  prior.focus();
  const dismiss = vi.fn();
  function Probe() {
    const contentRef = useRef<HTMLDivElement>(null);
    useModalOverlay({ open: true, contentRef, onEscape: dismiss });
    return createPortal(<div ref={contentRef} tabIndex={-1}><button>Frame action</button></div>, owner.body);
  }
  const { unmount } = render(<Probe />);
  try {
    expect(owner.body.style.overflow).toBe("hidden");
    expect(document.body.style.overflow).not.toBe("hidden");
    expect(prior).toHaveAttribute("inert");
    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(dismiss).not.toHaveBeenCalled();
    fireEvent.keyDown(owner.body, { key: "Escape" });
    expect(dismiss).toHaveBeenCalledOnce();
    unmount();
    expect(owner.body.style.overflow).toBe("scroll");
    expect(prior).not.toHaveAttribute("inert");
    expect(owner.activeElement).toBe(prior);
  } finally {
    unmount();
    frame.remove();
  }
});
