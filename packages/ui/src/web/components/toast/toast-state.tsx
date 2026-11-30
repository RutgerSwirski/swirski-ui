"use client";

import { createContext, useContext, useId, useMemo, useRef, useState, type ReactNode } from "react";

export type ToastTone = "blue" | "yellow" | "red" | "white";
export type ToastVariant = "solid" | "outline";
export type ToastSize = "sm" | "md" | "lg";
export type ToastType = "success" | "error" | "warning" | "info" | "loading" | "neutral";
export type ToastAction = { label: ReactNode; onClick: () => void; dismiss?: boolean };
export type ToastItem = {
  id: string;
  title: ReactNode;
  description?: ReactNode;
  content?: ReactNode;
  tone?: ToastTone;
  type?: ToastType;
  /** Milliseconds while visible. Zero or Infinity keeps a toast open. */
  duration?: number;
  action?: ToastAction;
  /** Plain text for assistive technology when title or description uses custom markup. */
  announcement?: string;
};
export type ToastInput = Omit<ToastItem, "id"> & { id?: string };
export type ToastMessage = string | Omit<ToastInput, "type">;
export type ToastPromiseMessages<T> = {
  loading: ToastMessage;
  success: ToastMessage | ((value: T) => ToastMessage);
  error: ToastMessage | ((error: unknown) => ToastMessage);
};
export type ToastActions = {
  addToast: (toast: ToastInput) => string;
  removeToast: (id: string) => void;
  dismissAll: () => void;
  update: (id: string, patch: Partial<Omit<ToastItem, "id">>) => void;
  promise: <T>(promise: PromiseLike<T>, messages: ToastPromiseMessages<T>) => Promise<T>;
} & Record<ToastType, (message: ToastMessage) => string>;

export type ToastProviderProps = {
  children: ReactNode;
  /** Default lifetime for semantic notifications, in milliseconds. */
  duration?: number;
  /** Number of concurrent visible notifications. */
  maxVisible?: number;
  /** Orders the visible notifications without changing FIFO queue admission. */
  order?: "oldest-first" | "newest-first";
  /** @deprecated Set styles on ToastViewport instead. */
  variant?: ToastVariant;
  /** @deprecated Set styles on ToastViewport instead. */
  size?: ToastSize;
  /** @deprecated Set styles on ToastViewport instead. */
  tone?: ToastTone;
};

type Entry = ToastItem & { sequence: number; revision: number; timed: boolean };
const ActionsContext = /* @__PURE__ */ createContext<ToastActions | null>(null);
const StateContext = /* @__PURE__ */ createContext<{
  toasts: Entry[]; visible: Entry[]; duration: number;
  expire: (id: string, sequence: number, revision: number) => void;
} | null>(null);

function messageInput(message: ToastMessage) {
  return typeof message === "string" ? { title: message } : message;
}

export function ToastProvider({ children, duration = 5000, maxVisible = 3, order = "oldest-first" }: ToastProviderProps) {
  const [toasts, setToasts] = useState<Entry[]>([]);
  const prefix = useId();
  const sequence = useRef(0);
  const { actions, expire } = useMemo(() => {
    function insert(input: ToastInput, timed: boolean) {
      const current = ++sequence.current;
      const id = input.id ?? `toast-${prefix}-${current}`;
      const entry = { ...input, id, sequence: current, revision: 0, timed };
      setToasts((items) => items.some((item) => item.id === id)
        ? items.map((item) => item.id === id ? entry : item)
        : [...items, entry]);
      return entry;
    }

    function update(id: string, patch: Partial<Omit<ToastItem, "id">>, expected?: number) {
      setToasts((items) => items.map((item) =>
        item.id === id && (expected === undefined || item.sequence === expected)
          ? { ...item, ...patch, id, revision: item.revision + 1 }
          : item));
    }

    const show = (type: ToastType) => (message: ToastMessage) => insert({ ...messageInput(message), type }, true).id;
    const settled = { description: undefined, content: undefined, duration: undefined, action: undefined, announcement: undefined, tone: undefined };
    const actions: ToastActions = {
      addToast: (input) => insert(input, input.type !== undefined).id,
      removeToast: (id) => setToasts((items) => items.filter((item) => item.id !== id)),
      dismissAll: () => setToasts([]),
      update: (id, patch) => update(id, patch),
      success: show("success"), error: show("error"), warning: show("warning"),
      info: show("info"), loading: show("loading"), neutral: show("neutral"),
      async promise<T>(task: PromiseLike<T>, messages: ToastPromiseMessages<T>) {
        const { id, sequence } = insert({ ...messageInput(messages.loading), type: "loading" }, true);
        const fail = () => update(id, { ...settled, title: "Could not display the operation result", type: "error" }, sequence);
        let value: T;
        try {
          value = await task;
        } catch (error) {
          try {
            const message = typeof messages.error === "function" ? messages.error(error) : messages.error;
            update(id, { ...settled, ...messageInput(message), type: "error" }, sequence);
          } catch {
            fail();
          }
          throw error;
        }
        try {
          const message = typeof messages.success === "function" ? messages.success(value) : messages.success;
          update(id, { ...settled, ...messageInput(message), type: "success" }, sequence);
        } catch (error) {
          fail();
          throw error;
        }
        return value;
      },
    };
    const expire = (id: string, sequence: number, revision: number) =>
      setToasts((items) => items.filter((item) => item.id !== id || item.sequence !== sequence || item.revision !== revision));
    return { actions, expire };
  }, [prefix]);
  const visible = toasts.slice(0, Math.max(1, Math.floor(maxVisible) || 1));
  if (order === "newest-first") visible.reverse();
  return <ActionsContext.Provider value={actions}>
    <StateContext.Provider value={{ toasts, visible, duration, expire }}>{children}</StateContext.Provider>
  </ActionsContext.Provider>;
}

/** Subscribe to stable actions without rerendering on queue changes. */
export function useToastActions() {
  const actions = useContext(ActionsContext);
  if (!actions) throw new Error("useToastActions must be used inside ToastProvider.");
  return actions;
}

export function useToastState() {
  const state = useContext(StateContext);
  if (!state) throw new Error("useToast must be used inside ToastProvider.");
  return state;
}

export function useToast() {
  const actions = useToastActions();
  const { toasts } = useToastState();
  return { ...actions, toasts: toasts as ToastItem[] };
}
