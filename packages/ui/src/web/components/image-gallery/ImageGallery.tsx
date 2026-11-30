"use client";

import { HTMLAttributes, PointerEvent, ReactNode, forwardRef, useEffect, useRef, useState } from "react";
import { Button } from "../button";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "../dialog";
import { useControllableState } from "../../hooks";
import { cn, focusVisibleStyles, swirskiAttrs } from "../../system";

export type ImageGalleryRenderArgs<T> = { item: T; index: number; active: boolean; fullscreen: boolean };
export type ImageGalleryProps<T = string> = Omit<HTMLAttributes<HTMLDivElement>, "children" | "onChange"> & {
  items: T[];
  /** Render passive media. Controls, links, and other interactive descendants are not supported. */
  renderImage: (args: ImageGalleryRenderArgs<T>) => ReactNode;
  getKey?: (item: T, index: number) => string;
  label?: string;
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  thumbnails?: boolean;
  zoom?: boolean;
};

function boundPan(value: number) {
  return Math.max(-25, Math.min(25, value));
}

function ImageGalleryInner<T>(
  { className, defaultIndex = 0, defaultOpen = false, getKey, index: controlledIndex, items, label = "Image gallery", onIndexChange, onOpenChange, open: controlledOpen, renderImage, thumbnails = true, zoom = false, ...props }: ImageGalleryProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  const [requestedIndex, setIndex] = useControllableState({ value: controlledIndex, defaultValue: defaultIndex, onChange: onIndexChange });
  const [open, setOpen] = useControllableState({ value: controlledOpen, defaultValue: defaultOpen, onChange: onOpenChange });
  const [pan, setPan] = useState<{ x: number; y: number } | null>(null);
  const drag = useRef<{ id: number; x: number; y: number } | undefined>(undefined);
  const last = Math.max(0, items.length - 1);
  const index = Math.max(0, Math.min(last, Math.trunc(requestedIndex) || 0));
  const hasItems = items.length > 0;
  const active = items[index];
  const activeKey = hasItems ? getKey?.(active, index) ?? active : undefined;
  const toggleZoom = () => {
    drag.current = undefined;
    setPan((position) => position ? null : { x: 0, y: 0 });
  };
  const go = (next: number) => {
    if (next >= 0 && next <= last && next !== index) setIndex(next);
  };
  useEffect(() => {
    if (controlledIndex === undefined && index !== requestedIndex) setIndex(index);
    if (!hasItems && open) setOpen(false);
  }, [controlledIndex, hasItems, index, open, requestedIndex, setIndex, setOpen]);
  useEffect(() => {
    drag.current = undefined;
    setPan(null);
  }, [open, index, activeKey, zoom]);
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id === event.pointerId) drag.current = undefined;
  };
  const controls = (fullscreen: boolean) => <>
    <Button type="button" size="sm" variant="outline" disabled={index <= 0} aria-label="Previous image" onClick={() => go(index - 1)}>←</Button>
    <span aria-live="polite" className="text-xs font-black uppercase">{items.length ? index + 1 : 0} / {items.length}</span>
    <Button type="button" size="sm" variant="outline" disabled={index >= last} aria-label="Next image" onClick={() => go(index + 1)}>→</Button>
    {fullscreen && zoom && <Button type="button" size="sm" onClick={toggleZoom} aria-pressed={Boolean(pan)}>{pan ? "Reset zoom" : "Zoom"}</Button>}
  </>;
  return <Dialog open={open} onOpenChange={setOpen}>
    <div ref={ref} className={cn("grid gap-3", className)} aria-label={label} {...swirskiAttrs("image-gallery", { variant: thumbnails ? "thumbnails" : "default" })} {...props}>
      <button type="button" aria-disabled={!hasItems || undefined} tabIndex={hasItems ? undefined : -1} aria-haspopup="dialog" aria-expanded={open && hasItems} aria-label={hasItems ? "Open fullscreen image" : "No images"} className={cn("relative min-h-48 overflow-hidden border-[length:var(--sw-border-width)] border-[var(--sw-color-border,var(--sw-color-ink))] bg-[var(--sw-color-surface)]", focusVisibleStyles)} onClick={(event) => {
        if (!hasItems) return;
        event.currentTarget.focus({ preventScroll: true });
        setOpen(true);
      }}>
        {hasItems ? renderImage({ item: active, index, active: true, fullscreen: false }) : "No images"}
      </button>
      <div className="flex items-center justify-center gap-3">{controls(false)}</div>
      {thumbnails && <div className="flex gap-2 overflow-x-auto" role="group" aria-label="Choose image">
        {items.map((item, itemIndex) => (
          <button key={getKey?.(item, itemIndex) ?? String(itemIndex)} type="button" aria-label={`Show image ${itemIndex + 1}`} aria-current={itemIndex === index ? "true" : undefined} onClick={() => go(itemIndex)} className={cn("h-16 w-16 shrink-0 overflow-hidden border-2 border-[var(--sw-color-ink)] aria-[current=true]:border-[var(--sw-color-focus)]", focusVisibleStyles)}>
            {renderImage({ item, index: itemIndex, active: itemIndex === index, fullscreen: false })}
          </button>
        ))}
      </div>}
    </div>
    {hasItems && <DialogContent className="flex h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] flex-col" onKeyDown={(event) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target !== event.currentTarget && !(event.target as Element).closest("[data-gallery-controls]")) return;
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        go(index + (event.key === "ArrowLeft" ? -1 : 1));
      }
    }}>
      <div className="flex items-start justify-between gap-3">
        <DialogTitle>{label}</DialogTitle>
        <DialogClose data-gallery-controls="" className="shrink-0" aria-label="Close fullscreen image">Close</DialogClose>
      </div>
      <div
        className={cn("flex min-h-0 flex-1 items-center justify-center overflow-hidden", pan && "touch-none cursor-grab active:cursor-grabbing", focusVisibleStyles)}
        tabIndex={pan ? 0 : undefined}
        role={pan ? "group" : undefined}
        aria-label={pan ? "Zoomed image. Use arrow keys to pan." : undefined}
        onKeyDown={(event) => {
          if (!pan || event.target !== event.currentTarget || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
          const { key } = event;
          if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(key)) return;
          event.preventDefault();
          setPan({
            x: boundPan(pan.x + (key === "ArrowLeft" ? 5 : key === "ArrowRight" ? -5 : 0)),
            y: boundPan(pan.y + (key === "ArrowUp" ? 5 : key === "ArrowDown" ? -5 : 0)),
          });
        }}
        onDoubleClick={zoom ? toggleZoom : undefined}
        onPointerDown={(event) => {
          if (!pan || drag.current || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
        }}
        onPointerMove={(event) => {
          if (drag.current?.id !== event.pointerId) return;
          const dx = event.clientX - drag.current.x;
          const dy = event.clientY - drag.current.y;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          const image = event.currentTarget.firstElementChild as HTMLDivElement;
          setPan((position) => position && ({
            x: boundPan(position.x + 100 * dx / (image.offsetWidth || 1)),
            y: boundPan(position.y + 100 * dy / (image.offsetHeight || 1)),
          }));
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      ><div
        className="max-h-full max-w-full"
        style={{ transform: pan ? `translate(${pan.x}%, ${pan.y}%) scale(1.5)` : undefined }}
      >{renderImage({ item: active, index, active: true, fullscreen: true })}</div></div>
      <div data-gallery-controls="" className="flex flex-wrap items-center justify-center gap-3">{controls(true)}</div>
    </DialogContent>}
  </Dialog>;
}

export const ImageGallery = /* @__PURE__ */ forwardRef(ImageGalleryInner) as <T = string>(props: ImageGalleryProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> }) => React.ReactElement;
