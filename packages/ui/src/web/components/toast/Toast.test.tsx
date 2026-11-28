import { act, renderHook } from "@testing-library/react";
import { expect, it } from "vitest";
import { ToastProvider, useToast } from "./Toast";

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
