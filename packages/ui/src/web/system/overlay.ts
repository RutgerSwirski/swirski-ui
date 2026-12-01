"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useRef, type RefObject } from "react";
import { focusInitialElement, trapFocus as trapFocusWithin } from "./focus";

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type LayerOptions = {
  open: boolean;
  contentRef: RefObject<HTMLElement | null>;
  rootRef?: RefObject<HTMLElement | null>;
  onEscape: () => void;
  onOutside?: (event: PointerEvent) => void;
  modal?: boolean;
};

export const OverlayParentContext = /* @__PURE__ */ createContext<RefObject<HTMLElement | null> | null>(null);
type Layer = Pick<LayerOptions, "contentRef" | "rootRef" | "modal"> & {
  parent: RefObject<HTMLElement | null> | null;
  latest: RefObject<LayerOptions>;
};
type DocumentState = {
  layers: Layer[];
  hidden: Set<Element>;
  lockCount: number;
  overflow: string;
  removeListeners?: () => void;
};

const documents = new WeakMap<Document, DocumentState>();

function getState(owner: Document) {
  let state = documents.get(owner);
  if (!state) {
    state = { layers: [], hidden: new Set(), lockCount: 0, overflow: "" };
    documents.set(owner, state);
  }
  return state;
}

function getTopModalIndex(layers: Layer[]) {
  return layers.map((entry) => entry.modal).lastIndexOf(true);
}

function shadowHost(node: Node) {
  return node.nodeType === 11 ? (node as ShadowRoot).host : undefined;
}

function updateBackground(owner: Document, { layers, hidden }: DocumentState) {
  for (const element of hidden) element.removeAttribute("inert");
  hidden.clear();

  const modalIndex = getTopModalIndex(layers);
  const modal = layers[modalIndex]?.contentRef.current;
  if (!modal) return;
  const modalWrapper = modal.parentNode;

  const allowed = new Set([modal, ...layers.slice(modalIndex + 1).flatMap((entry) =>
    [entry.contentRef.current, entry.rootRef?.current],
  )]);
  const ancestors = new Set<Node>();
  for (const element of allowed) {
    for (let node: Node | null = element ?? null; node && !ancestors.has(node);) {
      ancestors.add(node);
      node = node.parentNode ?? shadowHost(node) ?? null;
    }
  }

  function visit(parent: Element | ShadowRoot) {
    for (const child of parent.children) {
      if (allowed.has(child as HTMLElement) ||
          (parent === modalWrapper && child.hasAttribute("data-swirski-backdrop"))) continue;
      if (ancestors.has(child)) {
        visit(child);
        if (child.shadowRoot && ancestors.has(child.shadowRoot)) visit(child.shadowRoot);
      } else if (!child.hasAttribute("inert")) {
        child.setAttribute("inert", "");
        hidden.add(child);
      }
    }
  }

  visit(owner.body);
}

export function useOverlayLayer(options: LayerOptions) {
  const parent = useContext(OverlayParentContext);
  const latest = useRef(options);
  useEffect(() => {
    latest.current = options;
  }, [options]);
  const { open, contentRef, rootRef, modal } = options;

  useEffect(() => {
    const owner = (contentRef.current ?? rootRef?.current)?.ownerDocument;
    const view = owner?.defaultView;
    if (!open || !owner || !view) return;

    const state = getState(owner);
    const { layers } = state;
    const layer = { latest, contentRef, rootRef, modal, parent };
    // A child initially open in the same commit registers before its parent.
    const childIndex = layers.findIndex((entry) =>
      entry.parent === contentRef ||
      contentRef.current?.contains(entry.rootRef?.current ?? entry.contentRef.current),
    );
    layers.splice(childIndex < 0 ? layers.length : childIndex, 0, layer);
    updateBackground(owner, state);

    if (!state.removeListeners) {
      const onKeyDown = (event: KeyboardEvent) => {
        const top = layers[layers.length - 1];
        if (!top || event.key !== "Escape" || event.defaultPrevented) return;
        event.preventDefault();
        top.latest.current.onEscape();
      };
      const onPointerDown = (event: PointerEvent) => {
        const top = layers[layers.length - 1];
        if (!top || event.defaultPrevented) return;
        const path = event.composedPath();
        if (path.some((element) => element === top.rootRef?.current || element === top.contentRef.current)) return;
        top.latest.current.onOutside?.(event);
      };
      view.addEventListener("keydown", onKeyDown);
      view.addEventListener("pointerdown", onPointerDown);
      state.removeListeners = () => {
        view.removeEventListener("keydown", onKeyDown);
        view.removeEventListener("pointerdown", onPointerDown);
      };
    }
    return () => {
      layers.splice(layers.indexOf(layer), 1);
      updateBackground(owner, state);
      if (!layers.length) {
        state.removeListeners?.();
        state.removeListeners = undefined;
      }
    };
  }, [open, contentRef, rootRef, modal, parent]);
}

function lockBodyScroll(owner: Document, state: DocumentState) {
  if (state.lockCount === 0) {
    state.overflow = owner.body.style.overflow;
    owner.body.style.overflow = "hidden";
  }

  state.lockCount++;
  return () => {
    state.lockCount--;
    if (state.lockCount === 0) owner.body.style.overflow = state.overflow;
  };
}

function activeElement(owner: Document) {
  let focus = owner.activeElement;
  while (focus?.shadowRoot?.activeElement) focus = focus.shadowRoot.activeElement;
  return focus as HTMLElement | null;
}

export type UseModalOverlayOptions = {
  autoFocus?: boolean;
  contentRef: RefObject<HTMLElement | null>;
  lockScroll?: boolean;
  onEscape: () => void;
  open: boolean;
  dismissOnBackdrop?: boolean;
  initialFocusSelector?: string;
  restoreFocus?: boolean;
  trapFocus?: boolean;
};

export function useModalOverlay({
  autoFocus = true,
  contentRef,
  dismissOnBackdrop = true,
  initialFocusSelector,
  lockScroll = true,
  onEscape,
  open,
  restoreFocus = true,
  trapFocus = true,
}: UseModalOverlayOptions) {
  const previousFocus = useRef<HTMLElement | null>(null);
  useBrowserLayoutEffect(() => {
    const owner = contentRef.current?.ownerDocument;
    if (open && owner) previousFocus.current = activeElement(owner);
  }, [open, contentRef]);

  useOverlayLayer({
    open, contentRef, onEscape, modal: true,
    onOutside: (event) => {
      const target = event.composedPath()[0] as Element | undefined;
      if (dismissOnBackdrop && event.button === 0 && target?.parentNode === contentRef.current?.parentNode &&
          target?.hasAttribute?.("data-swirski-backdrop")) onEscape();
    },
  });

  useEffect(() => {
    const owner = contentRef.current?.ownerDocument;
    const view = owner?.defaultView;
    if (!open || !owner || !view) return;

    const state = getState(owner);
    const { layers } = state;
    const previouslyFocusedElement = previousFocus.current;
    const releaseScrollLock = lockScroll ? lockBodyScroll(owner, state) : undefined;
    const animationFrame = autoFocus
      ? view.requestAnimationFrame(() => {
          if (contentRef.current &&
              isActiveModal() &&
              !inPortalledLayer(activeElement(owner))) {
            focusInitialElement(contentRef.current, initialFocusSelector);
          }
        })
      : undefined;

    const isActiveModal = () =>
      layers[getTopModalIndex(layers)]?.contentRef === contentRef;
    const portalledContent = () => {
      const index = layers.findIndex((layer) => layer.contentRef === contentRef);
      return layers.slice(index + 1).flatMap((layer) => {
        const content = layer.contentRef.current;
        return content && !contentRef.current?.contains(content) ? [content] : [];
      });
    };
    const inPortalledLayer = (target: Node | null) =>
      portalledContent().some((content) => content.contains(target));
    const handleKeyDown = (event: KeyboardEvent) => {
      if (trapFocus && isActiveModal() && !event.defaultPrevented && contentRef.current) {
        trapFocusWithin(contentRef.current, event, portalledContent());
      }
    };
    const handleFocus = (event: FocusEvent) => {
      const path = event.composedPath();
      if (trapFocus && isActiveModal() && contentRef.current &&
          !path.includes(contentRef.current) && !portalledContent().some((content) => path.includes(content))) {
        focusInitialElement(contentRef.current, initialFocusSelector);
      }
    };

    view.addEventListener("keydown", handleKeyDown);
    owner.addEventListener("focusin", handleFocus);
    const observer = new view.MutationObserver(() => updateBackground(owner, state));
    observer.observe(owner.body, { childList: true, subtree: true });
    for (let root = contentRef.current?.getRootNode(); root;) {
      const host = shadowHost(root);
      if (!host) break;
      observer.observe(root, { childList: true, subtree: true });
      root = host.getRootNode();
    }

    return () => {
      if (animationFrame !== undefined) {
        view.cancelAnimationFrame(animationFrame);
      }

      releaseScrollLock?.();
      view.removeEventListener("keydown", handleKeyDown);
      owner.removeEventListener("focusin", handleFocus);
      observer.disconnect();

      if (!restoreFocus) return;
      const activeModal = layers[getTopModalIndex(layers)]?.contentRef.current;
      if (
        previouslyFocusedElement &&
        previouslyFocusedElement.isConnected && previouslyFocusedElement.ownerDocument === owner &&
        !previouslyFocusedElement.closest("[inert]") &&
        (!activeModal || previouslyFocusedElement !== owner.body)
      ) {
        previouslyFocusedElement.focus();
      } else if (activeModal && !activeModal.contains(activeElement(owner))) {
        focusInitialElement(activeModal);
      }
    };
  }, [autoFocus, contentRef, initialFocusSelector, lockScroll, open, restoreFocus, trapFocus]);
}
