import { act, cleanup, fireEvent, renderHook, screen, within } from "@testing-library/react";
import { StrictMode, type ReactNode } from "react";
import { afterEach, expect, it, vi } from "vitest";
import { ToastProvider, ToastViewport, useToast, useToastActions, type ToastProviderProps } from "./Toast";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

it("keeps toast actions stable across queued additions and removals", () => {
  const { result } = renderHook(useToast, { wrapper: ToastProvider });
  const { addToast, removeToast } = result.current;
  act(() => {
    addToast({ title: "first", id: "first" });
    addToast({ title: "second", id: "second" });
    removeToast("first");
  });
  expect(result.current.toasts.map((toast) => toast.id)).toEqual(["second"]);
  expect(result.current.addToast).toBe(addToast);
  expect(result.current.removeToast).toBe(removeToast);
});

function setup(options: Omit<ToastProviderProps, "children"> = {}) {
  return renderHook(useToast, { wrapper: ({ children }: { children: ReactNode }) =>
    <StrictMode><ToastProvider {...options}>{children}<ToastViewport /></ToastProvider></StrictMode> });
}

function tick(ms: number) {
  act(() => vi.advanceTimersByTime(ms));
}

it("starts a queued timer only on promotion and keeps legacy notifications persistent", () => {
  vi.useFakeTimers();
  const { result, unmount } = setup({ duration: 100, maxVisible: 1 });
  act(() => {
    result.current.success({ id: "first", title: "First" });
    result.current.success({ id: "second", title: "Second" });
    result.current.addToast({ id: "legacy", title: "Legacy" });
  });
  expect(screen.getByRole("heading", { name: "First" })).toBeVisible();
  expect(screen.queryByRole("heading", { name: "Second" })).toBeNull();
  tick(100);
  expect(screen.getByRole("heading", { name: "Second" })).toBeVisible();
  tick(100);
  expect(screen.getByRole("heading", { name: "Legacy" })).toBeVisible();
  tick(1000);
  expect(result.current.toasts.map(({ id }) => id)).toEqual(["legacy"]);
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});

it("resumes remaining time only after pointer, focus and document pauses all clear", () => {
  vi.useFakeTimers();
  const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(false);
  const { result } = setup({ duration: 100 });
  act(() => { result.current.success("Saved"); });
  const row = screen.getByRole("group", { name: "Notification" });
  tick(40);
  fireEvent.pointerEnter(row, { pointerType: "mouse" });
  act(() => within(row).getByRole("button").focus());
  hidden.mockReturnValue(true);
  fireEvent(document, new Event("visibilitychange"));
  tick(1000);
  fireEvent.pointerLeave(row);
  act(() => (document.activeElement as HTMLElement).blur());
  tick(1000);
  expect(result.current.toasts).toHaveLength(1);
  hidden.mockReturnValue(false);
  fireEvent(document, new Event("visibilitychange"));
  tick(59);
  expect(result.current.toasts).toHaveLength(1);
  tick(1);
  expect(result.current.toasts).toHaveLength(0);
});

it("replaces an explicit ID in place and resets the duration while paused", () => {
  vi.useFakeTimers();
  const { result } = setup({ duration: 100 });
  act(() => { result.current.success({ title: "Original", id: "same" }); });
  const row = screen.getByRole("group", { name: "Notification" });
  tick(70);
  fireEvent.pointerEnter(row, { pointerType: "mouse" });
  act(() => {
    result.current.info({ title: "Replacement", id: "same" });
    result.current.update("same", { title: "Updated", duration: 200 });
  });
  tick(1000);
  expect(within(row).getByRole("heading", { name: "Updated" })).toBeVisible();
  expect(result.current.toasts).toHaveLength(1);
  fireEvent.pointerLeave(row);
  tick(199);
  expect(result.current.toasts).toHaveLength(1);
  tick(1);
  expect(result.current.toasts).toHaveLength(0);
});

it("updates one promise toast and preserves fulfillment and rejection", async () => {
  const { result } = setup();
  let resolve!: (value: string) => void;
  const task = new Promise<string>((done) => { resolve = done; });
  const messages = { loading: "Saving", success: (value: string) => `Saved ${value}`, error: "Save failed" };
  let tracked!: Promise<string>;
  act(() => { tracked = result.current.promise(task, messages); });
  const id = result.current.toasts[0].id;
  await act(async () => { resolve("project"); await expect(tracked).resolves.toBe("project"); });
  expect(result.current.toasts[0]).toMatchObject({ id, title: "Saved project", type: "success" });
  const error = new Error("offline");
  await act(async () => {
    await expect(result.current.promise(Promise.reject(error), messages)).rejects.toBe(error);
  });
  expect(document.querySelector('[aria-live="assertive"]')).toHaveTextContent("Save failed");
  expect(document.querySelector('[aria-live="polite"]')).toHaveTextContent("Saved project");
});

it("ignores a settled promise after dismissal or replacement and runs actions once", async () => {
  const { result } = setup();
  let resolve!: () => void;
  const task = new Promise<void>((done) => { resolve = done; });
  let tracked!: Promise<void>;
  const undo = vi.fn();
  act(() => {
    tracked = result.current.promise(task, { loading: { title: "Saving", id: "save" }, success: "Saved", error: "Failed" });
    result.current.removeToast("save");
    result.current.success({ id: "save", title: "Archived", action: { label: "Undo", onClick: undo } });
  });
  await act(async () => { resolve(); await tracked; });
  expect(screen.getByRole("heading", { name: "Archived" })).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Undo" }));
  expect(undo).toHaveBeenCalledOnce();
  expect(result.current.toasts).toHaveLength(0);
});

it("keeps action-only subscribers stable and isolates providers", () => {
  const first = renderHook(useToastActions, { wrapper: ToastProvider });
  const second = renderHook(useToast, { wrapper: ToastProvider });
  const actions = first.result.current;
  act(() => {
    actions.warning("One");
    second.result.current.info("Two");
  });
  expect(first.result.current).toBe(actions);
  expect(second.result.current.toasts.map((toast) => toast.title)).toEqual(["Two"]);
});

it("orders admitted toasts, repeats announcements, and restores focus on dismissal", () => {
  const { result } = renderHook(useToast, { wrapper: ({ children }) => (
    <ToastProvider order="newest-first" maxVisible={2}>
      <button>Original focus</button>{children}<ToastViewport />
    </ToastProvider>
  ) });
  const origin = screen.getByRole("button", { name: "Original focus" });
  origin.focus();
  act(() => {
    result.current.info({ id: "one", title: "Repeated", duration: 0 });
    result.current.info({ id: "two", title: "Repeated", duration: 0 });
    result.current.error({ id: "three", title: "Queued", duration: 0 });
  });
  const polite = document.querySelector('[aria-live="polite"]');
  expect(polite?.children).toHaveLength(2);
  const firstDismiss = screen.getAllByRole("button", { name: "Dismiss notification" })[0];
  act(() => firstDismiss.focus());
  fireEvent.click(firstDismiss);
  expect(origin).toHaveFocus();
  expect(result.current.toasts.map(({ id }) => id)).toEqual(["one", "three"]);
  expect(document.querySelector('[aria-live="assertive"]')).toHaveTextContent("Queued");
  act(() => result.current.dismissAll());
  expect(polite?.children).toHaveLength(0);
});
