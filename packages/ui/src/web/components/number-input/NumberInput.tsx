"use client";

import { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import { useControllableState } from "../../hooks/use-controllable-state";
import { composeRefs, swirskiAttrs } from "../../system";
import { useFieldControl } from "../../system/field";
import { Button } from "../button";
import { Input, type InputProps } from "../field";

export type NumberInputProps = Omit<InputProps, "type" | "value" | "defaultValue" | "min" | "max" | "step" | "pattern"> & {
  value?: number | null;
  defaultValue?: number | null;
  onValueChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  /** Increment size. Use "any" for unrestricted precision and a stepper increment of one. */
  step?: number | "any";
  precision?: number;
  steppers?: boolean;
};

const decimal = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;
function parse(text: string) {
  return decimal.test(text) && Number.isFinite(Number(text)) ? Number(text) : null;
}

function decimalPlaces(value: number) {
  const [mantissa, exponent = "0"] = String(value).split("e");
  return Math.max(0, (mantissa.split(".")[1]?.length ?? 0) - Number(exponent));
}

function display(value: number | null) {
  if (value === null || !Number.isFinite(value)) return "";
  const text = String(value);
  return text.includes("e") ? value.toLocaleString("en-US", { useGrouping: false, maximumSignificantDigits: 17 }) : text;
}

export const NumberInput = /* @__PURE__ */ forwardRef<HTMLInputElement, NumberInputProps>(
  function NumberInput({ value, defaultValue = null, onValueChange, min, max, step = "any",
    precision, steppers = false, disabled, required, readOnly, form, onChange, onFocus, onBlur, onKeyDown, ...props }, ref) {
    const field = useFieldControl({ disabled, required, readOnly });
    const input = useRef<HTMLInputElement>(null);
    const mergedRef = useMemo(() => composeRefs(input, ref), [ref]);
    const [initial] = useState(defaultValue);
    const controlled = value !== undefined;
    const [number, setNumber] = useControllableState({ value, defaultValue: initial, onChange: onValueChange });
    const [draft, setDraft] = useState<string | null>(null);
    // Keep spellings such as "0." only while they represent the owner's value.
    // Drop rejected or superseded drafts before committing the DOM value.
    const compatible = draft === null || parse(draft) === number;
    if (!compatible || (field.readOnly && draft !== null)) setDraft(null);
    const text = compatible && !field.readOnly && draft !== null ? draft : display(number);
    const increment = typeof step === "number" && Number.isFinite(step) && step > 0 ? step : 1;
    const parsed = parse(text);
    const editable = !field.disabled && !field.readOnly;
    const invalidDraft = text !== "" && parsed === null;
    const incrementFrom = (direction: 1 | -1) => {
      const current = parsed ?? min ?? 0;
      const base = min ?? 0;
      const position = (current - base) / increment;
      const nearest = Math.round(position);
      const aligned = Math.abs(position - nearest) < 1e-9;
      const index = aligned ? nearest + direction : direction > 0 ? Math.ceil(position) : Math.floor(position);
      const next = base + index * increment;
      return Number(next.toFixed(Math.min(100, Math.max(decimalPlaces(base), decimalPlaces(increment)))));
    };
    const canStep = (direction: 1 | -1) => {
      const next = incrementFrom(direction);
      return editable && Number.isFinite(next) && (min === undefined || next >= min) && (max === undefined || next <= max);
    };
    function move(direction: 1 | -1) {
      if (!canStep(direction)) return;
      const next = incrementFrom(direction);
      setNumber(next);
      setDraft(value === undefined ? display(next) : null);
    }

    useEffect(() => {
      let message = "";
      if (text !== "" && parsed === null) message = "Enter a decimal number.";
      else if (parsed !== null) {
        const steps = (parsed - (min ?? 0)) / increment;
        if (min !== undefined && parsed < min) message = `Enter a number no smaller than ${min}.`;
        else if (max !== undefined && parsed > max) message = `Enter a number no larger than ${max}.`;
        else if (precision !== undefined && (text.split(".")[1]?.length ?? 0) > precision) message = `Use at most ${precision} decimal places.`;
        else if (step !== "any" && Math.abs(steps - Math.round(steps)) > 1e-9) message = `Use increments of ${increment}.`;
      }
      input.current?.setCustomValidity(editable ? message : "");
    }, [text, parsed, min, max, step, increment, precision, editable]);

    useEffect(() => {
      const owner = input.current?.form;
      let subscribed = true;
      const reset = (event: Event) => queueMicrotask(() => {
        if (!subscribed || event.defaultPrevented) return;
        if (!controlled) setNumber(initial);
        setDraft(null);
      });
      owner?.addEventListener("reset", reset);
      return () => { subscribed = false; owner?.removeEventListener("reset", reset); };
    }, [form, initial, setNumber, controlled]);

    return <div {...swirskiAttrs("number-input")} className="flex items-center gap-2">
      <Input {...props} name={invalidDraft ? undefined : props.name} ref={mergedRef} form={form} inputMode="decimal" value={text}
        disabled={field.disabled} required={field.required} readOnly={field.readOnly}
        onChange={(event) => {
          onChange?.(event);
          const next = event.currentTarget.value;
          setDraft(next);
          setNumber(parse(next));
        }}
        onFocus={onFocus}
        onBlur={(event) => {
          if (controlled && event.currentTarget.validity.valid) setDraft(null);
          onBlur?.(event);
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          if (!steppers || event.defaultPrevented || !editable || event.nativeEvent.isComposing) return;
          if (event.key === "ArrowUp" || event.key === "ArrowDown") {
            event.preventDefault();
            move(event.key === "ArrowUp" ? 1 : -1);
          }
        }} />
      {steppers && <>
        <Button type="button" size="sm" aria-label="Decrease value" disabled={!canStep(-1)} onClick={() => move(-1)}>−</Button>
        <Button type="button" size="sm" aria-label="Increase value" disabled={!canStep(1)} onClick={() => move(1)}>+</Button>
      </>}
    </div>;
  },
);
