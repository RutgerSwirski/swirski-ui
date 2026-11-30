"use client";

import { HTMLAttributes, PointerEvent, ReactNode, forwardRef, useCallback, useEffect, useRef, useState } from "react";
import { Button } from "../button";
import { Dialog, DialogClose, DialogContent, DialogTitle } from "../dialog";
import { useControllableState } from "../../hooks";
import { cn, swirskiAttrs } from "../../system";

export type ImageGalleryRenderArgs<T> = { item: T; index: number; active: boolean; fullscreen: boolean };
export type ImageGalleryProps<T = string> = Omit<HTMLAttributes<HTMLDivElement>, "children" | "onChange"> & {
  items: T[];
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

function ImageGalleryInner<T>(
  { className, defaultIndex = 0, defaultOpen = false, getKey, index: controlledIndex, items, label = "Image gallery", onIndexChange, onOpenChange, open: controlledOpen, renderImage, thumbnails = true, zoom = false, ...props }: ImageGalleryProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  const [index, setIndex] = useControllableState({ value: controlledIndex, defaultValue: defaultIndex, onChange: onIndexChange });
  const [open, setOpen] = useControllableState({ value: controlledOpen, defaultValue: defaultOpen, onChange: onOpenChange });
  const [zoomed, setZoomed] = useState(false);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef<{ id: number; x: number; y: number } | undefined>(undefined);
  const last = Math.max(0, items.length - 1);
  const resetZoom = useCallback(() => {
    drag.current = undefined;
    setZoomed(false);
    setPan({ x: 0, y: 0 });
  }, []);
  const go = useCallback((next: number) => { setIndex(Math.max(0, Math.min(last, next))); }, [last, setIndex]);
  useEffect(() => { if (index > last) go(last); }, [go, index, last]);
  useEffect(resetZoom, [open, index, zoom, resetZoom]);
  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id === event.pointerId) drag.current = undefined;
  };
  const active = items[index];
  const controls = (fullscreen: boolean) => <>
    <Button type="button" size="sm" variant="outline" disabled={index <= 0} aria-label="Previous image" onClick={() => go(index - 1)}>←</Button>
    <span aria-live="polite" className="text-xs font-black uppercase">{items.length ? index + 1 : 0} / {items.length}</span>
    <Button type="button" size="sm" variant="outline" disabled={index >= last} aria-label="Next image" onClick={() => go(index + 1)}>→</Button>
    {fullscreen && zoom && <Button type="button" size="sm" onClick={() => zoomed ? resetZoom() : setZoomed(true)} aria-pressed={zoomed}>{zoomed ? "Reset zoom" : "Zoom"}</Button>}
  </>;
  return <Dialog open={open} onOpenChange={setOpen}>
    <div ref={ref} className={cn("grid gap-3", className)} aria-label={label} {...swirskiAttrs("image-gallery", { variant: thumbnails ? "thumbnails" : "default" })} {...props}>
      <button type="button" disabled={!active} aria-haspopup="dialog" aria-expanded={open} aria-label="Open fullscreen image" className="relative min-h-48 overflow-hidden border-[length:var(--sw-border-width)] border-[var(--sw-color-border,var(--sw-color-ink))] bg-[var(--sw-color-surface)]" onClick={(event) => {
        event.currentTarget.focus({ preventScroll: true });
        setOpen(true);
      }}>
        {active && renderImage({ item: active, index, active: true, fullscreen: false })}
      </button>
      <div className="flex items-center justify-center gap-3">{controls(false)}</div>
      {thumbnails && <div className="flex gap-2 overflow-x-auto" role="group" aria-label="Choose image">
        {items.map((item, itemIndex) => (
          <button key={getKey?.(item, itemIndex) ?? String(itemIndex)} type="button" aria-label={`Show image ${itemIndex + 1}`} aria-current={itemIndex === index ? "true" : undefined} onClick={() => go(itemIndex)} className="h-16 w-16 shrink-0 overflow-hidden border-2 border-[var(--sw-color-ink)] aria-[current=true]:outline aria-[current=true]:outline-2 aria-[current=true]:outline-offset-2">
            {renderImage({ item, index: itemIndex, active: itemIndex === index, fullscreen: false })}
          </button>
        ))}
      </div>}
    </div>
    {active && <DialogContent className="flex h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] flex-col" onKeyDown={(event) => { if (event.key === "ArrowLeft") go(index - 1); if (event.key === "ArrowRight") go(index + 1); }}>
      <div className="flex items-start justify-between gap-3">
        <DialogTitle>{label}</DialogTitle>
        <DialogClose className="shrink-0" aria-label="Close fullscreen image">Close</DialogClose>
      </div>
      <div
        className={cn("flex min-h-0 flex-1 items-center justify-center overflow-hidden", zoomed && "touch-none cursor-grab active:cursor-grabbing")}
        onDoubleClick={() => zoom && (zoomed ? resetZoom() : setZoomed(true))}
        onPointerDown={(event) => {
          if (!zoomed || drag.current || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
        }}
        onPointerMove={(event) => {
          if (!zoomed || drag.current?.id !== event.pointerId) return;
          const dx = event.clientX - drag.current.x;
          const dy = event.clientY - drag.current.y;
          drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
          const image = event.currentTarget.firstElementChild as HTMLDivElement;
          setPan(({ x, y }) => ({
            x: Math.max(-25, Math.min(25, x + 100 * dx / (image.offsetWidth || 1))),
            y: Math.max(-25, Math.min(25, y + 100 * dy / (image.offsetHeight || 1))),
          }));
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
      ><div
        className="max-h-full max-w-full"
        style={{ transform: zoomed ? `translate(${pan.x}%, ${pan.y}%) scale(1.5)` : undefined }}
      >{renderImage({ item: active, index, active: true, fullscreen: true })}</div></div>
      <div className="flex flex-wrap items-center justify-center gap-3">{controls(true)}</div>
    </DialogContent>}
  </Dialog>;
}

export const ImageGallery = /* @__PURE__ */ forwardRef(ImageGalleryInner) as <T = string>(props: ImageGalleryProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> }) => React.ReactElement;
