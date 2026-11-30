"use client";

import { ChangeEvent, DragEvent, HTMLAttributes, ReactNode, forwardRef, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { Button } from "../button";
import { Field, FieldError, FieldHint, Label } from "../field";
import { Progress } from "../progress";
import { cn, swirskiAttrs } from "../../system";

export type MediaUploadStatus = "idle" | "uploading" | "success" | "error";
export type MediaUploadItem = {
  id: string;
  file?: File;
  url?: string;
  /** Caller-supplied URLs remain caller-owned. Generated URLs are valid while the item is in the field. */
  previewUrl?: string;
  name: string;
  status: MediaUploadStatus;
  progress?: number;
  error?: string;
};
export type MediaUploadResult = { url: string };
export type MediaUploadCallback = (file: File, context: { signal: AbortSignal; onProgress: (progress: number) => void }) => Promise<MediaUploadResult>;
export type MediaUploadFieldProps = Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> & {
  label: string;
  hint?: string;
  name?: string;
  /** Comma-separated extensions, MIME types, or MIME wildcards. Validate again on the server. */
  accept?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxSize?: number;
  value?: MediaUploadItem[];
  defaultValue?: MediaUploadItem[];
  onValueChange?: (items: MediaUploadItem[]) => void;
  onUpload?: MediaUploadCallback;
  renderPreview?: (item: MediaUploadItem, index: number) => ReactNode;
  disabled?: boolean;
};

const makeId = () => globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2);

function accepts(file: File, specifiers: string[]) {
  const type = file.type.toLowerCase();
  const name = file.name.toLowerCase();
  return !specifiers.length || specifiers.some((specifier) => {
    if (specifier.startsWith(".")) return name.endsWith(specifier);
    if (specifier.endsWith("/*")) return type.startsWith(specifier.slice(0, -1));
    return type === specifier;
  });
}

export const MediaUploadField = /* @__PURE__ */ forwardRef<HTMLDivElement, MediaUploadFieldProps>(function MediaUploadField(
  { accept = "image/*", className, defaultValue = [], disabled, hint, label, maxFiles = Number.POSITIVE_INFINITY, maxSize, multiple = true, name, onUpload, onValueChange, renderPreview, value, ...props }, ref,
) {
  const controlled = value !== undefined;
  const [internalItems, setInternalItems] = useState(defaultValue);
  const items = value ?? internalItems;
  const itemsRef = useRef(items);
  const inputId = useId();
  const [dropActive, setDropActive] = useState(false);
  const [fieldError, setFieldError] = useState("");
  const attempts = useRef(new Map<string, { controller: AbortController; file: File }>());
  const ownedUrls = useRef(new Set<string>());
  const owner = useRef({ controlled, onValueChange });
  useLayoutEffect(() => { owner.current = { controlled, onValueChange }; }, [controlled, onValueChange]);
  useLayoutEffect(() => {
    itemsRef.current = items;
    for (const [id, attempt] of attempts.current) {
      if (!items.some((item) => item.id === id && item.file === attempt.file)) {
        attempts.current.delete(id);
        attempt.controller.abort();
      }
    }
    for (const url of ownedUrls.current) {
      if (!items.some((item) => item.previewUrl === url)) {
        ownedUrls.current.delete(url);
        URL.revokeObjectURL(url);
      }
    }
  }, [items]);
  useEffect(() => {
    const uploads = attempts.current;
    const urls = ownedUrls.current;
    return () => {
      for (const { controller } of uploads.values()) controller.abort();
      uploads.clear();
      for (const url of urls) URL.revokeObjectURL(url);
      urls.clear();
    };
  }, []);
  const commit = (next: MediaUploadItem[]) => {
    itemsRef.current = next;
    if (!owner.current.controlled) setInternalItems(next);
    owner.current.onValueChange?.(next);
  };
  const update = (id: string, patch: Partial<MediaUploadItem>) => commit(itemsRef.current.map((item) => item.id === id ? { ...item, ...patch } : item));
  const upload = async (item: MediaUploadItem) => {
    if (disabled || !item.file || !onUpload) return;
    attempts.current.get(item.id)?.controller.abort();
    const controller = new AbortController();
    const attempt = { controller, file: item.file };
    attempts.current.set(item.id, attempt);
    const isCurrent = () => !controller.signal.aborted && attempts.current.get(item.id) === attempt;
    update(item.id, { status: "uploading", progress: 0, error: undefined });
    try {
      const result = await onUpload(item.file, {
        signal: controller.signal,
        onProgress: (progress) => {
          if (isCurrent() && Number.isFinite(progress)) update(item.id, { progress: Math.max(0, Math.min(100, progress)) });
        },
      });
      if (isCurrent()) update(item.id, { status: "success", progress: 100, url: result.url });
    } catch (error) {
      if (isCurrent()) update(item.id, { status: "error", error: error instanceof Error ? error.message : "Upload failed" });
    } finally {
      if (attempts.current.get(item.id) === attempt) attempts.current.delete(item.id);
    }
  };
  const addFiles = (files: File[]) => {
    if (disabled || !files.length) return;
    const available = Math.max(0, multiple ? maxFiles - itemsRef.current.length : Math.min(maxFiles, 1));
    const specifiers = accept.toLowerCase().split(",").map((part) => part.trim()).filter(Boolean);
    const accepted = files.filter((file) => accepts(file, specifiers) && (maxSize === undefined || file.size <= maxSize)).slice(0, available);
    setFieldError(accepted.length < files.length ? "Check file types and limits." : "");
    if (!accepted.length) return;
    const next = accepted.map<MediaUploadItem>((file) => {
      const previewUrl = URL.createObjectURL(file);
      ownedUrls.current.add(previewUrl);
      return { id: makeId(), file, name: file.name, previewUrl, status: onUpload ? "idle" : "success" };
    });
    if (!multiple) {
      for (const item of itemsRef.current) attempts.current.get(item.id)?.controller.abort();
    }
    commit(multiple ? [...itemsRef.current, ...next] : next);
    if (onUpload) next.forEach((item) => void upload(item));
  };
  const onInput = (event: ChangeEvent<HTMLInputElement>) => { addFiles(Array.from(event.currentTarget.files ?? [])); event.currentTarget.value = ""; };
  const remove = (id: string) => {
    if (disabled) return;
    attempts.current.get(id)?.controller.abort();
    commit(itemsRef.current.filter((entry) => entry.id !== id));
  };
  const move = (id: string, offset: number) => { if (disabled) return; const from = itemsRef.current.findIndex((item) => item.id === id); const to = from + offset; if (from < 0 || to < 0 || to >= itemsRef.current.length) return; const next = [...itemsRef.current]; [next[from], next[to]] = [next[to], next[from]]; commit(next); };
  const drop = (event: DragEvent<HTMLDivElement>) => { event.preventDefault(); setDropActive(false); addFiles(Array.from(event.dataTransfer.files)); };
  return <Field ref={ref} className={className} disabled={disabled} invalid={Boolean(fieldError)} {...swirskiAttrs("media-upload-field", { variant: multiple ? "multiple" : "single" })} {...props}>
    <Label htmlFor={inputId}>{label}</Label>
    <input id={inputId} className="sr-only" type="file" accept={accept} multiple={multiple} disabled={disabled} onChange={onInput} />
    {name && items.map((item) => item.url && <input key={`input-${item.id}`} type="hidden" name={name} value={item.url} disabled={disabled} />)}
    <div className={cn("border-2 border-dashed border-[var(--sw-color-ink)] p-5 text-center", !disabled && dropActive && "bg-[var(--sw-color-accent,var(--sw-color-yellow))] text-[color:var(--sw-color-on-accent,var(--sw-color-on-yellow))]")} onDragEnter={() => { if (!disabled) setDropActive(true); }} onDragLeave={() => setDropActive(false)} onDragOver={(event) => event.preventDefault()} onDrop={drop}>
      <p className="font-black uppercase">{dropActive ? "Drop files here" : "Drag files here"}</p>
      <label htmlFor={disabled ? undefined : inputId} aria-disabled={disabled} className="mt-3 inline-flex min-h-10 cursor-pointer aria-disabled:cursor-not-allowed aria-disabled:opacity-60 items-center border-2 border-[var(--sw-color-ink)] bg-[var(--sw-color-accent,var(--sw-color-yellow))] text-[color:var(--sw-color-on-accent,var(--sw-color-on-yellow))] px-4 py-2 text-sm font-black uppercase shadow-[var(--sw-shadow-sm)]">Choose files</label>
    </div>
    {hint && <FieldHint>{hint}</FieldHint>}{fieldError && <FieldError>{fieldError}</FieldError>}
    {items.length > 0 && <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{items.map((item, index) => <li key={item.id} className="min-w-0 border-2 border-[var(--sw-color-ink)] bg-[var(--sw-color-surface)]">
      <div className="aspect-square overflow-hidden border-b-2 border-[var(--sw-color-ink)]">{renderPreview ? renderPreview(item, index) : item.previewUrl || item.url ? <img src={item.previewUrl ?? item.url} alt="" className="h-full w-full object-cover" /> : null}</div>
      <div className="grid gap-2 p-2"><p className="truncate text-xs font-bold">{item.name}</p>{item.status === "uploading" && <Progress value={item.progress ?? 0} aria-label={`Uploading ${item.name}`} />}{item.error && <p className="text-xs font-bold text-[color:var(--sw-color-red-text)]">{item.error}</p>}
      <div className="grid grid-cols-2 gap-2"><Button type="button" size="sm" variant="outline" disabled={disabled || index === 0} aria-label={`Move ${item.name} earlier`} onClick={() => move(item.id, -1)}>←</Button><Button type="button" size="sm" variant="outline" disabled={disabled || index === items.length - 1} aria-label={`Move ${item.name} later`} onClick={() => move(item.id, 1)}>→</Button></div>
      {item.status === "error" && onUpload && <Button type="button" size="sm" disabled={disabled} onClick={() => void upload(item)}>Retry</Button>}<Button type="button" size="sm" variant="outline" disabled={disabled} onClick={() => remove(item.id)}>Remove</Button></div>
    </li>)}</ul>}
  </Field>;
});
