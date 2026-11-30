"use client";

import { HTMLAttributes, KeyboardEvent, forwardRef, useEffect, useId, useMemo, useRef, useState } from "react";
import { Button } from "../button";
import { Field, FieldHint, Input, Label } from "../field";
import { useControllableState } from "../../hooks";
import { cn, swirskiAttrs } from "../../system";

export type TagPickerProps = Omit<HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> & {
  name: string;
  label: string;
  hint?: string;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (tags: string[]) => void;
  suggestions?: string[];
  maxSuggestions?: number;
  placeholder?: string;
  disabled?: boolean;
};

export const TagPicker = /* @__PURE__ */ forwardRef<HTMLDivElement, TagPickerProps>(function TagPicker(
  { className, defaultValue = [], disabled, hint, label, maxSuggestions = 5, name, onValueChange, placeholder = "Search or add a tag", suggestions = [], value, ...props }, ref,
) {
  const [tags, setTags] = useControllableState({ value, defaultValue, onChange: onValueChange });
  const [query, setQuery] = useState("");
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const initialTags = useRef(defaultValue);
  const controlled = value !== undefined;
  useEffect(() => {
    const form = inputRef.current?.form;
    const reset = (event: Event) => queueMicrotask(() => {
      if (event.defaultPrevented || !inputRef.current) return;
      setQuery("");
      if (!controlled) setTags(initialTags.current);
    });
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, [controlled, setTags]);
  const hasTag = (candidate: string) => tags.some((tag) => tag.toLocaleLowerCase() === candidate.toLocaleLowerCase());
  const matches = useMemo(() => suggestions.filter((tag) => !hasTag(tag) && tag.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())).slice(0, maxSuggestions), [suggestions, query, tags, maxSuggestions]);
  const add = (candidate: string) => {
    if (disabled) return;
    const tag = candidate.trim();
    if (tag && !hasTag(tag)) setTags((current) => [...current, tag]);
    setQuery("");
  };
  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.nativeEvent.isComposing && event.keyCode !== 229) { event.preventDefault(); add(query); }
  };
  return (
    <Field ref={ref} className={className} disabled={disabled} {...swirskiAttrs("tag-picker", { variant: "default" })} {...props}>
      <Label htmlFor={inputId}>{label}</Label>
      {hint && <FieldHint>{hint}</FieldHint>}
      {tags.length > 0 && <ul className="flex flex-wrap gap-2" aria-label={`${label} selected tags`}>
        {tags.map((tag, index) => <li key={`${tag}-${index}`} className="inline-flex items-center gap-1 border-[length:var(--sw-border-width)] border-[var(--sw-color-border,var(--sw-color-ink))] bg-[var(--sw-color-accent,var(--sw-color-yellow))] text-[color:var(--sw-color-on-accent,var(--sw-color-on-yellow))] pl-2 text-sm font-bold">
          <input type="hidden" name={name} value={tag} disabled={disabled} />
          <span>{tag}</span><button type="button" disabled={disabled} className="min-h-8 min-w-8 font-black" aria-label={`Remove ${tag}`} onClick={() => {
            inputRef.current?.focus();
            setTags((current) => current.filter((_, position) => position !== index));
          }}>×</button>
        </li>)}
      </ul>}
      <div className="flex gap-2"><Input ref={inputRef} id={inputId} value={query} disabled={disabled} autoComplete="off" placeholder={placeholder} onChange={(event) => setQuery(event.currentTarget.value)} onKeyDown={onKeyDown} /><Button type="button" size="sm" disabled={disabled || !query.trim()} onClick={() => add(query)}>Add</Button></div>
      {matches.length > 0 && <div className={cn("flex flex-wrap gap-2")} role="group" aria-label={`Suggested ${label.toLocaleLowerCase()} tags`}>{matches.map((tag) => <Button key={tag} type="button" size="sm" variant="outline" disabled={disabled} onClick={() => { inputRef.current?.focus(); add(tag); }}>+ {tag}</Button>)}</div>}
    </Field>
  );
});
