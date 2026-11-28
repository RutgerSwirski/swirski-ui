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

it("keeps an open shadow host interactive and makes both backgrounds inert", () => {
  const host = document.body.appendChild(document.createElement("div"));
  const outside = document.body.appendChild(document.createElement("button"));
  const shadow = host.attachShadow({ mode: "open" });
  const inside = shadow.appendChild(document.createElement("button"));
  inside.focus();
  function Probe() {
    const contentRef = useRef<HTMLDivElement>(null);
    useModalOverlay({ open: true, contentRef, onEscape: vi.fn() });
    return createPortal(<div ref={contentRef} tabIndex={-1}><button>Shadow action</button></div>, shadow);
  }
  const { unmount } = render(<Probe />);
  try {
    expect(host).not.toHaveAttribute("inert");
    expect(outside).toHaveAttribute("inert");
    expect(inside).toHaveAttribute("inert");
  } finally {
    unmount();
    host.remove();
    outside.remove();
  }
});
