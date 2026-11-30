"use client";

import { HTMLAttributes, PointerEvent, ReactNode, forwardRef, useCallback, useEffect, useRef, useState } from "react";
import { Button } from "../button";
import { Dialog, DialogContent, DialogTitle } from "../dialog";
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
  const drag = useRef<{ x: number; y: number; panX: number; panY: number } | undefined>(undefined);
  const last = Math.max(0, items.length - 1);
  const resetZoom = () => { setZoomed(false); setPan({ x: 0, y: 0 }); };
  const go = useCallback((next: number) => { setIndex(Math.max(0, Math.min(last, next))); setZoomed(false); setPan({ x: 0, y: 0 }); }, [last, setIndex]);
  useEffect(() => { if (index > last) go(last); }, [go, index, last]);
  const active = items[index];
  const controls = (fullscreen: boolean) => <>
    <Button type="button" size="sm" variant="outline" disabled={index <= 0} aria-label="Previous image" onClick={() => go(index - 1)}>←</Button>
    <span aria-live="polite" className="text-xs font-black uppercase">{items.length ? index + 1 : 0} / {items.length}</span>
    <Button type="button" size="sm" variant="outline" disabled={index >= last} aria-label="Next image" onClick={() => go(index + 1)}>→</Button>
    {fullscreen && zoom && <Button type="button" size="sm" onClick={() => zoomed ? resetZoom() : setZoomed(true)} aria-pressed={zoomed}>{zoomed ? "Reset zoom" : "Zoom"}</Button>}
  </>;
  return <Dialog open={open} onOpenChange={setOpen}>
    <div ref={ref} className={cn("grid gap-3", className)} aria-label={label} {...swirskiAttrs("image-gallery", { variant: thumbnails ? "thumbnails" : "default" })} {...props}>
      <button type="button" disabled={!active} aria-haspopup="dialog" aria-label="Open fullscreen image" className="relative min-h-48 overflow-hidden border-[length:var(--sw-border-width)] border-[var(--sw-color-border,var(--sw-color-ink))] bg-[var(--sw-color-surface)]" onClick={() => setOpen(true)}>
        {active && renderImage({ item: active, index, active: true, fullscreen: false })}
      </button>
      <div className="flex items-center justify-center gap-3">{controls(false)}</div>
      {thumbnails && <div className="flex gap-2 overflow-x-auto" role="list" aria-label="Choose image">{items.map((item, itemIndex) => <button role="listitem" type="button" key={getKey?.(item, itemIndex) ?? String(itemIndex)} aria-label={`Show image ${itemIndex + 1}`} aria-current={itemIndex === index ? "true" : undefined} onClick={() => go(itemIndex)} className="h-16 w-16 shrink-0 overflow-hidden border-2 border-[var(--sw-color-ink)] aria-[current=true]:outline aria-[current=true]:outline-2 aria-[current=true]:outline-offset-2">{renderImage({ item, index: itemIndex, active: itemIndex === index, fullscreen: false })}</button>)}</div>}
    </div>
    {active && <DialogContent className="h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)]" onKeyDown={(event) => { if (event.key === "ArrowLeft") go(index - 1); if (event.key === "ArrowRight") go(index + 1); }}>
      <DialogTitle>{label}</DialogTitle>
      <div
        className={cn("flex min-h-0 flex-1 items-center justify-center overflow-hidden", zoomed && "touch-none cursor-grab active:cursor-grabbing")}
        onDoubleClick={() => zoom && (zoomed ? resetZoom() : setZoomed(true))}
        onPointerDown={(event: PointerEvent<HTMLDivElement>) => { if (!zoomed) return; event.currentTarget.setPointerCapture(event.pointerId); drag.current = { x: event.clientX, y: event.clientY, panX: pan.x, panY: pan.y }; }}
        onPointerMove={(event: PointerEvent<HTMLDivElement>) => { if (!zoomed || !drag.current) return; setPan({ x: drag.current.panX + event.clientX - drag.current.x, y: drag.current.panY + event.clientY - drag.current.y }); }}
        onPointerUp={() => { drag.current = undefined; }}
      ><div className="max-h-full max-w-full transition-transform" style={{ transform: zoomed ? `translate(${pan.x}px, ${pan.y}px) scale(1.5)` : undefined }}>{renderImage({ item: active, index, active: true, fullscreen: true })}</div></div>
      <div className="flex items-center justify-center gap-3">{controls(true)}</div>
    </DialogContent>}
  </Dialog>;
}

export const ImageGallery = /* @__PURE__ */ forwardRef(ImageGalleryInner) as <T = string>(props: ImageGalleryProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> }) => React.ReactElement;
