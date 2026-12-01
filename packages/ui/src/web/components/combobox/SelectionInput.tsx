"use client";

import { useEffect, useId, useMemo, useRef, useState, type ForwardedRef, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { usePortalRoot } from "../../hooks/use-portal-root";
import { composeRefs, swirskiAttrs } from "../../system";
import { useFieldControl } from "../../system/field";
import { useFloatingPosition } from "../../system/floating";
import { useOverlayLayer } from "../../system/overlay";
import { Button } from "../button";
import { Input, type InputProps } from "../field";

export type ComboboxOption = { value: string; label: string; disabled?: boolean };
export type ComboboxGroup = { label: string; options: readonly ComboboxOption[] };

export type SelectionInputProps = Omit<InputProps, "value" | "defaultValue" | "onChange" | "type" | "children"> & {
  options: readonly (ComboboxOption | ComboboxGroup)[];
  search?: string;
  defaultSearch?: string;
  onSearchChange?: (search: string) => void;
  filter?: false | ((option: ComboboxOption, search: string) => boolean);
  loading?: boolean;
  loadingText?: string;
  emptyText?: string;
  clearable?: boolean;
};

type Props = SelectionInputProps & {
  multiple?: boolean;
  selection: readonly string[];
  onSelection: (values: string[]) => void;
  onReset: () => void;
  inputRef: ForwardedRef<HTMLInputElement>;
  selectionLimit?: number;
};

const defaultFilter = (option: ComboboxOption, query: string) =>
  option.label.toLowerCase().includes(query.trim().toLowerCase());

export function SelectionInput({
  multiple = false, selection, defaultSearch = "", options, search, onSearchChange, filter = defaultFilter,
  loading = false, loadingText = "Loading options", emptyText = "No options", clearable = false,
  onSelection, onReset, inputRef, selectionLimit, name, form, disabled, required, readOnly,
  onKeyDown, onBlur, onClick, onCompositionStart, onCompositionEnd, ...props
}: Props) {
  const field = useFieldControl({ disabled, required, readOnly });
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const mergedRef = useMemo(() => composeRefs(input, inputRef), [inputRef]);
  const popup = useRef<HTMLDivElement>(null);
  const optionNodes = useRef(new Map<string, HTMLElement>());
  const labelCache = useRef(new Map<string, string>());
  const composing = useRef(false);
  const scopedPortal = usePortalRoot();
  const ownerRoot = input.current?.getRootNode();
  const portal = scopedPortal === scopedPortal?.ownerDocument.body
    ? ownerRoot?.nodeType === 11 ? ownerRoot as DocumentFragment : input.current?.ownerDocument.body ?? scopedPortal
    : scopedPortal;
  const listId = useId();
  const [initialSearch] = useState(defaultSearch);
  const [query, setQuery] = useState(initialSearch);
  const [opened, setOpened] = useState(false);
  const [highlighted, setHighlighted] = useState<string>();
  const open = opened && !field.disabled && !field.readOnly;
  const all = useMemo(() => options.flatMap((item) => "options" in item ? item.options : [item]), [options]);
  useEffect(() => {
    for (const option of all) labelCache.current.set(option.value, option.label);
  }, [all]);
  const labelFor = (value: string) => all.find((item) => item.value === value)?.label ?? labelCache.current.get(value) ?? value;
  const typed = search ?? query;
  const shown = !open && !multiple ? (selection[0] === undefined ? "" : labelFor(selection[0])) : typed;
  const matches = (option: ComboboxOption) => filter === false || filter(option, typed);
  const limitReached = multiple && selectionLimit !== undefined && selection.length >= selectionLimit;
  const unavailable = (option: ComboboxOption) => option.disabled || (limitReached && !selection.includes(option.value));
  const visible = loading ? [] : all.filter(matches);
  const enabled = visible.filter((option) => !unavailable(option));
  const active = enabled.some((option) => option.value === highlighted) ? highlighted : undefined;
  const optionId = (value: string) => `${listId}-${all.findIndex((option) => option.value === value)}`;
  const changeSearch = (value: string) => {
    if (search === undefined) setQuery(value);
    onSearchChange?.(value);
    setHighlighted(undefined);
  };
  const close = () => { setOpened(false); setHighlighted(undefined); if (search === undefined) setQuery(initialSearch); };
  useEffect(() => {
    if (field.disabled || field.readOnly) {
      setOpened(false);
      setHighlighted(undefined);
      if (search === undefined) setQuery(initialSearch);
    }
  }, [field.disabled, field.readOnly, initialSearch, search]);
  const floating = useFloatingPosition({ open: open && Boolean(portal), referenceRef: input, floatingRef: popup, matchReferenceWidth: true });
  useOverlayLayer({ open: open && Boolean(portal), rootRef: root, contentRef: popup, onEscape: () => {
    if (!composing.current) close();
  }, onOutside: close });

  useEffect(() => {
    if (open && active !== undefined) optionNodes.current.get(active)?.scrollIntoView?.({ block: "nearest" });
  }, [active, open]);
  useEffect(() => {
    input.current?.setCustomValidity(field.required && !field.disabled && selection.length === 0 ? "Select an option." : "");
  }, [field.required, field.disabled, selection.length]);
  useEffect(() => {
    const owner = input.current?.form;
    let subscribed = true;
    const reset = (event: Event) => queueMicrotask(() => {
      if (!subscribed || event.defaultPrevented) return;
      onReset();
      close();
      if (search !== undefined) onSearchChange?.(initialSearch);
    });
    owner?.addEventListener("reset", reset);
    return () => { subscribed = false; owner?.removeEventListener("reset", reset); };
  });

  function choose(option: ComboboxOption) {
    if (!open || loading || unavailable(option)) return;
    onSelection(multiple
      ? selection.includes(option.value) ? selection.filter((value) => value !== option.value) : [...selection, option.value]
      : [option.value]);
    changeSearch("");
    if (!multiple) close();
  }

  function handleKey(event: KeyboardEvent<HTMLInputElement>) {
    onKeyDown?.(event);
    if (composing.current || event.nativeEvent.isComposing || event.keyCode === 229) {
      if (event.key === "Escape") event.stopPropagation();
      return;
    }
    if (event.defaultPrevented || field.readOnly || field.disabled) return;
    if (event.key === "Escape" && open) {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpened(true);
      const current = enabled.findIndex((option) => option.value === active);
      const next = event.key === "ArrowDown" ? Math.min(current + 1, enabled.length - 1) : current < 0 ? enabled.length - 1 : Math.max(current - 1, 0);
      setHighlighted(enabled[next]?.value);
    } else if (event.key === "Enter" && open) {
      event.preventDefault();
      const option = enabled.find((item) => item.value === active);
      if (option) choose(option);
    }
  }

  const removable = !field.disabled && !field.readOnly;
  function remove(values: string[]) {
    onSelection(values);
    input.current?.focus();
  }

  function renderOption(option: ComboboxOption) {
    return <div key={option.value} id={optionId(option.value)} role="option"
      aria-selected={selection.includes(option.value)} aria-disabled={unavailable(option) || undefined}
      ref={(node) => { if (node) optionNodes.current.set(option.value, node); else optionNodes.current.delete(option.value); }}
      className="cursor-pointer break-words px-3 py-2 aria-disabled:cursor-not-allowed aria-disabled:opacity-60 aria-selected:font-black data-[active=true]:bg-[var(--sw-color-blue)] data-[active=true]:text-[var(--sw-color-on-blue)]"
      data-active={active === option.value}
      onPointerMove={() => { if (!unavailable(option)) setHighlighted(option.value); }}
      onPointerDown={(event) => { if (event.isPrimary && event.button === 0) event.preventDefault(); }}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => choose(option)}>{option.label}</div>;
  }

  return <div ref={root} {...swirskiAttrs(multiple ? "multi-select" : "combobox")} className="grid gap-2">
    {multiple && selection.length > 0 && <div className="flex flex-wrap gap-2">
      {selection.map((value) => removable
        ? <Button key={value} type="button" size="sm" variant="outline" aria-label={`Remove ${labelFor(value)}`}
            onClick={() => remove(selection.filter((item) => item !== value))}>{labelFor(value)} ×</Button>
        : <span key={value}>{labelFor(value)}</span>)}
    </div>}
    <div className="flex items-center gap-2">
      <Input {...props} ref={mergedRef} form={form} disabled={field.disabled} readOnly={field.readOnly} required={false}
        role="combobox" autoComplete="off" aria-autocomplete="list" aria-expanded={open && Boolean(portal)}
        aria-required={field.required || undefined} aria-controls={open && portal ? listId : undefined}
        aria-activedescendant={open && portal && active !== undefined ? optionId(active) : undefined}
        value={shown}
        onChange={(event) => { setOpened(true); changeSearch(event.currentTarget.value); }}
        onClick={(event) => { onClick?.(event); if (!event.defaultPrevented && removable) setOpened(true); }}
        onBlur={(event) => { onBlur?.(event); close(); }}
        onCompositionStart={(event) => { composing.current = true; onCompositionStart?.(event); }}
        onCompositionEnd={(event) => { composing.current = false; onCompositionEnd?.(event); }}
        onKeyDown={handleKey} />
      {clearable && removable && selection.length > 0 && <Button type="button" size="sm" variant="outline" onClick={() => remove([])}>{multiple ? "Clear all" : "Clear"}</Button>}
    </div>
    {name && selection.map((value) => <input key={value} type="hidden" name={name} value={value} form={form} disabled={field.disabled} />)}
    {open && portal && createPortal(
      <div ref={popup} style={floating} {...swirskiAttrs("selection-popup")}
        className="z-50 max-h-60 overflow-auto border-[length:var(--sw-border-width)] border-[color:var(--sw-color-border)] bg-[var(--sw-color-surface)] text-[color:var(--sw-color-ink)] shadow-[var(--sw-shadow-sm)]">
        <div id={listId} role="listbox" aria-label={props["aria-label"] ?? "Options"} aria-multiselectable={multiple || undefined} aria-busy={loading || undefined}>
          {!loading && options.map((item, index) => {
            if (!("options" in item)) return matches(item) ? renderOption(item) : null;
            const group = item.options.filter(matches);
            return group.length > 0 && <div key={index} role="group" aria-label={item.label}>
              <div aria-hidden="true" className="px-3 py-1 text-xs font-black uppercase">{item.label}</div>
              {group.map(renderOption)}
            </div>;
          })}
        </div>
        {(loading || visible.length === 0) && <div role="status" className="px-3 py-2">{loading ? loadingText : emptyText}</div>}
      </div>, portal)}
  </div>;
}
