import { StrictMode, startTransition } from "react";
import { act, render, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useControllableState } from "./use-controllable-state";
import { useDisclosure } from "./use-disclosure";
import { useLocalStorage } from "./use-local-storage";
import { useMediaQuery } from "./use-media-query";
import { useClipboard } from "./use-clipboard";
import { useClickOutside } from "./use-click-outside";
import { useEscapeKey } from "./use-escape-key";

it("accumulates functional updates under StrictMode and notifies synchronously", () => {
  const change = vi.fn();
  const { result } = renderHook(() => useControllableState({ defaultValue: 0, onChange: change }), { wrapper: StrictMode });
  const set = result.current[1];
  act(() => {
    startTransition(() => set((n) => n + 1));
    set((n) => n + 2);
    set(3);
    expect(change.mock.calls).toEqual([[1], [3], [3]]);
  });
  expect(result.current[0]).toBe(3);
  expect(result.current[1]).toBe(set);
});

it("uses the last committed controlled value and callback, including rejected requests", () => {
  const first = vi.fn(), latest = vi.fn();
  const { result, rerender } = renderHook(({ value, onChange }) => useControllableState({ value, onChange, defaultValue: 0 }), {
    initialProps: { value: 1, onChange: first },
    wrapper: StrictMode,
  });
  const set = result.current[1];
  rerender({ value: 10, onChange: latest });
  act(() => {
    set((n) => n + 1);
    set((n) => n + 1);
  });
  expect(first).not.toHaveBeenCalled();
  expect(latest.mock.calls).toEqual([[11], [11]]);
  expect(result.current[0]).toBe(10);
});

it("supports literal function state and batches disclosure actions", () => {
  const fn = () => "initial";
  const next = () => "next";
  const { result } = renderHook(() => [useControllableState({ defaultValue: fn }), useDisclosure()] as const);
  expect(result.current[0][0]).toBe(fn);
  const { toggle } = result.current[1][1];
  act(() => {
    result.current[0][1](() => next);
    toggle();
    toggle();
  });
  expect(result.current[0][0]).toBe(next);
  expect(result.current[1][0]).toBe(false);
});

it("synchronizes same-tab storage and clears all keys on a cross-tab clear", () => {
  window.localStorage.clear();
  const a = renderHook(() => useLocalStorage("a", 0), { wrapper: StrictMode });
  const b = renderHook(() => useLocalStorage("a", 0));
  const c = renderHook(() => useLocalStorage("b", 0));
  act(() => {
    a.result.current[1]((n) => n + 1);
    b.result.current[1]((n) => n + 1);
    c.result.current[1](7);
  });
  expect([a.result.current[0], b.result.current[0], c.result.current[0]]).toEqual([2, 2, 7]);
  act(() => {
    localStorage.clear();
    window.dispatchEvent(new StorageEvent("storage", { key: null, storageArea: localStorage }));
  });
  expect([a.result.current[0], b.result.current[0], c.result.current[0]]).toEqual([0, 0, 0]);
  expect(localStorage.length).toBe(0);
});

it("keeps working with a throwing storage accessor and a failing serializer", () => {
  const access = vi.spyOn(window, "localStorage", "get").mockImplementation(() => { throw new Error("blocked"); });
  try {
    const { result } = renderHook(() => useLocalStorage("blocked", 0, { serialize: () => { throw new Error("serialize"); } }));
    act(() => { result.current[1](4); result.current[1]((n) => n + 1); });
    expect(result.current[0]).toBe(5);
    act(() => result.current[2]());
    expect(result.current[0]).toBe(0);
  } finally {
    access.mockRestore();
  }
});

it("shares media query listeners, switches queries and handles unavailable APIs", () => {
  const queries = new Map<string, { matches: boolean; addEventListener: ReturnType<typeof vi.fn>; removeEventListener: ReturnType<typeof vi.fn> }>();
  for (const q of ["a", "b"]) queries.set(q, { matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn() });
  vi.stubGlobal("matchMedia", vi.fn((q) => queries.get(q)));
  try {
    const a = renderHook(({ query }) => useMediaQuery(query, true), { initialProps: { query: "a" }, wrapper: StrictMode });
    const b = renderHook(() => useMediaQuery("a"));
    const media = queries.get("a")!;
    expect(media.addEventListener.mock.calls.length - media.removeEventListener.mock.calls.length).toBe(1);
    act(() => {
      media.matches = true;
      media.addEventListener.mock.calls.at(-1)![1]({ matches: true });
    });
    expect([a.result.current, b.result.current]).toEqual([true, true]);
    a.rerender({ query: "b" });
    expect(a.result.current).toBe(false);
    a.unmount();
    b.unmount();
    expect(media.removeEventListener).toHaveBeenCalledTimes(media.addEventListener.mock.calls.length);
    vi.stubGlobal("matchMedia", undefined);
    expect(renderHook(() => useMediaQuery("missing", true)).result.current).toBe(true);
  } finally {
    vi.unstubAllGlobals();
  }
});

it("reports clipboard fallback failure and removes the temporary element", async () => {
  const original = document.execCommand;
  for (const command of [() => false, () => { throw new Error("blocked"); }]) {
    document.execCommand = command;
    const { result, unmount } = renderHook(() => useClipboard());
    try {
      await act(async () => { await expect(result.current.copy("text")).rejects.toThrow(); });
      expect(result.current.copied).toBe(false);
      expect(result.current.error).toBeInstanceOf(Error);
      expect(document.querySelector("textarea")).toBeNull();
    } finally {
      unmount();
      document.execCommand = original;
    }
  }
});

it("listens in the element's document, respects composed paths and skips canceled events", () => {
  const frame = document.body.appendChild(document.createElement("iframe"));
  const doc = frame.contentDocument!;
  const shadow = doc.body.appendChild(doc.createElement("div")).attachShadow({ mode: "open" });
  const host = shadow.appendChild(doc.createElement("div"));
  const outside = vi.fn(), escape = vi.fn();
  function Probe() {
    useClickOutside({ current: host }, outside);
    useEscapeKey(escape, { target: doc });
    return null;
  }
  const { unmount } = render(<Probe />);
  try {
    host.dispatchEvent(new Event("pointerdown", { bubbles: true, composed: true }));
    const canceled = new Event("pointerdown", { bubbles: true, cancelable: true });
    canceled.preventDefault();
    doc.body.dispatchEvent(canceled);
    doc.body.dispatchEvent(new Event("pointerdown", { bubbles: true }));
    const key = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true });
    key.preventDefault();
    doc.body.dispatchEvent(key);
    expect(outside).toHaveBeenCalledOnce();
    expect(escape).not.toHaveBeenCalled();
    unmount();
    doc.body.dispatchEvent(new Event("pointerdown", { bubbles: true }));
    expect(outside).toHaveBeenCalledOnce();
  } finally {
    frame.remove();
  }
});

it("warns once when control mode changes and resumes the previous local state", () => {
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  const { result, rerender } = renderHook(
    ({ value }: { value: number | undefined }) => useControllableState({ value, defaultValue: 0 }),
    { initialProps: { value: undefined as number | undefined }, wrapper: StrictMode },
  );
  try {
    act(() => result.current[1](3));
    rerender({ value: 10 });
    expect(result.current[0]).toBe(10);
    rerender({ value: undefined });
    expect(result.current[0]).toBe(3);
    expect(warn).toHaveBeenCalledOnce();
  } finally {
    warn.mockRestore();
  }
});

it("restarts clipboard feedback for each success and ignores completion after reset", async () => {
  vi.useFakeTimers();
  const descriptor = Object.getOwnPropertyDescriptor(navigator, "clipboard");
  let finish = () => {};
  const writeText = vi.fn().mockResolvedValue(undefined);
  Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText } });
  try {
    const { result, unmount } = renderHook(() => useClipboard({ timeout: 100 }));
    await act(async () => result.current.copy("first"));
    act(() => vi.advanceTimersByTime(75));
    await act(async () => result.current.copy("second"));
    act(() => vi.advanceTimersByTime(75));
    expect(result.current.copied).toBe(true);
    act(() => vi.advanceTimersByTime(25));
    expect(result.current.copied).toBe(false);
    writeText.mockImplementationOnce(() => new Promise<void>((resolve) => { finish = resolve; }));
    const pending = result.current.copy("pending");
    act(() => result.current.reset());
    await act(async () => { finish(); await pending; });
    expect(result.current.copied).toBe(false);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  } finally {
    if (descriptor) Object.defineProperty(navigator, "clipboard", descriptor);
    else Reflect.deleteProperty(navigator, "clipboard");
    vi.useRealTimers();
  }
});
