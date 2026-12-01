import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Combobox } from "./combobox";
import { Dialog, DialogContent, DialogTitle } from "./dialog";
import { Field, FieldLabel } from "./field";
import { MultiSelect } from "./multi-select";
import { NumberInput } from "./number-input";

const options = [{ label: "Materials", options: [
  { value: "cotton", label: "Cotton" },
  { value: "silk", label: "Silk", disabled: true },
  { value: "wool", label: "Wool" },
] }];

it("keeps the active descendant valid through filtering, loading and IME", () => {
  const onValueChange = vi.fn();
  const { rerender } = render(<Combobox aria-label="Material" options={options} value="cotton" onValueChange={onValueChange} />);
  const input = screen.getByRole("combobox");
  fireEvent.keyDown(input, { key: "ArrowDown" });
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(input).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: "Wool" }).id);
  fireEvent.compositionStart(input);
  fireEvent.keyDown(input, { key: "Enter", isComposing: true });
  expect(onValueChange).not.toHaveBeenCalled();
  fireEvent.compositionEnd(input);
  fireEvent.keyDown(input, { key: "Enter" });
  expect(onValueChange).toHaveBeenCalledWith("wool");
  expect(input).toHaveValue("Cotton");
  fireEvent.change(input, { target: { value: "woo" } });
  fireEvent.keyDown(input, { key: "ArrowDown" });
  rerender(<Combobox aria-label="Material" options={[]} value="cotton" loading />);
  expect(input).not.toHaveAttribute("aria-activedescendant");
  expect(screen.getByRole("status")).toHaveTextContent("Loading");
});

it("registers native validation and repeated values with an external form", async () => {
  render(<>
    <form id="materials" aria-label="Order" />
    <Field required><FieldLabel>Materials</FieldLabel>
      <MultiSelect name="material" form="materials" options={options} selectionLimit={2} clearable />
    </Field>
    <Combobox aria-label="Disabled" name="ignored" form="materials" options={options} defaultValue="wool" disabled />
  </>);
  const form = screen.getByRole<HTMLFormElement>("form");
  const input = screen.getByRole("combobox", { name: "Materials" });
  expect(form.checkValidity()).toBe(false);
  for (const [label, key] of [["Cotton", "ArrowDown"], ["Wool", "ArrowUp"]]) {
    fireEvent.keyDown(input, { key });
    expect(input).toHaveAttribute("aria-activedescendant", screen.getByRole("option", { name: label }).id);
    fireEvent.keyDown(input, { key: "Enter" });
  }
  expect(form.checkValidity()).toBe(true);
  expect(new FormData(form).getAll("material")).toEqual(["cotton", "wool"]);
  expect(new FormData(form).has("ignored")).toBe(false);
  fireEvent.click(screen.getByRole("button", { name: "Remove Cotton" }));
  expect(input).toHaveFocus();
  await act(async () => form.reset());
  expect(new FormData(form).getAll("material")).toEqual([]);
});

it("closes a nested selection popup before its dialog", () => {
  render(<Dialog defaultOpen><DialogContent><DialogTitle>Edit</DialogTitle>
    <Combobox aria-label="Material" options={options} />
  </DialogContent></Dialog>);
  const input = screen.getByRole("combobox");
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(screen.getByRole("listbox")).toBeInTheDocument();
  fireEvent.keyDown(input, { key: "Escape" });
  expect(screen.queryByRole("listbox")).toBeNull();
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  fireEvent.keyDown(input, { key: "Escape" });
  expect(screen.queryByRole("dialog")).toBeNull();
});

it("keeps controlled multi-selection and form values when the caller rejects a change", () => {
  const onValueChange = vi.fn();
  render(<form aria-label="Controlled form">
    <MultiSelect aria-label="Materials" name="materials" options={options} value={["cotton"]} onValueChange={onValueChange} clearable />
  </form>);
  fireEvent.click(screen.getByRole("button", { name: "Clear all" }));
  expect(onValueChange).toHaveBeenCalledWith([]);
  expect(screen.getByRole("button", { name: "Remove Cotton" })).toBeVisible();
  expect(new FormData(screen.getByRole<HTMLFormElement>("form")).getAll("materials")).toEqual(["cotton"]);
});

it("preserves intermediate decimals, steps without floating point artifacts and resets", async () => {
  render(<>
    <form id="weight" aria-label="Weight form" />
    <NumberInput aria-label="Weight" name="weight" form="weight" defaultValue={-0.2} step={0.1} min={-1} required steppers />
  </>);
  const input = screen.getByRole<HTMLInputElement>("textbox");
  const form = screen.getByRole<HTMLFormElement>("form");
  fireEvent.change(input, { target: { value: "-" } });
  expect(input).toHaveValue("-");
  expect(form.checkValidity()).toBe(false);
  fireEvent.change(input, { target: { value: "0." } });
  expect(input).toHaveValue("0.");
  fireEvent.change(input, { target: { value: "0.2" } });
  fireEvent.keyDown(input, { key: "ArrowUp" });
  expect(new FormData(form).get("weight")).toBe("0.3");
  await act(async () => form.reset());
  expect(input).toHaveValue("-0.2");
});

it("reconciles controlled number drafts against the owner before reading form data", async () => {
  const proposal = vi.fn();
  const fixture = (value: number | null) => <form aria-label="Controlled weight">
    <NumberInput aria-label="Weight" name="weight" value={value} onValueChange={proposal} step={0.1} steppers />
  </form>;
  const { rerender } = render(fixture(0));
  const input = screen.getByRole<HTMLInputElement>("textbox");
  const form = screen.getByRole<HTMLFormElement>("form");
  input.focus();
  fireEvent.change(input, { target: { value: "0." } });
  expect(new FormData(form).get("weight")).toBe("0.");
  fireEvent.change(input, { target: { value: "0.4" } });
  expect(proposal).toHaveBeenLastCalledWith(0.4);
  expect(input).toHaveValue("0");
  expect(new FormData(form).get("weight")).toBe("0");
  fireEvent.keyDown(input, { key: "ArrowUp" });
  expect(proposal).toHaveBeenLastCalledWith(0.1);
  expect(input).toHaveValue("0");
  fireEvent.change(input, { target: { value: "0." } });
  rerender(fixture(2));
  expect(input).toHaveValue("2");
  expect(new FormData(form).get("weight")).toBe("2");
  rerender(fixture(0));
  expect(input).toHaveValue("0");
  fireEvent.change(input, { target: { value: "0." } });
  await act(async () => form.reset());
  expect(input).toHaveValue("0");
  rerender(fixture(null));
  fireEvent.change(input, { target: { value: "-" } });
  expect(input).toHaveValue("-");
  expect(form.checkValidity()).toBe(false);
  expect(new FormData(form).has("weight")).toBe(false);
});

it("keeps a controlled draft that fails precision validation visible on blur", () => {
  render(<NumberInput aria-label="Precise weight" value={1} precision={1} />);
  const input = screen.getByRole<HTMLInputElement>("textbox");
  fireEvent.change(input, { target: { value: "1.00" } });
  fireEvent.blur(input);
  expect(input).toHaveValue("1.00");
  expect(input.validationMessage).toBe("Use at most 1 decimal places.");
});

it("shows the selected label when controlled search closes, including during option replacement", () => {
  const request = vi.fn();
  const fixture = (value: string, search: string, collection = options) => <Combobox
    aria-label="Material" options={collection} value={value} search={search}
    onSearchChange={request} filter={false} />;
  const { rerender } = render(fixture("cotton", ""));
  const input = screen.getByRole<HTMLInputElement>("combobox");
  expect(input).toHaveValue("Cotton");
  fireEvent.click(input);
  expect(input).toHaveValue("");
  fireEvent.change(input, { target: { value: "q" } });
  expect(request).toHaveBeenLastCalledWith("q");
  expect(input).toHaveValue("");
  fireEvent.keyDown(input, { key: "ArrowUp" });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(request).toHaveBeenLastCalledWith("");
  rerender(fixture("wool", "old query", []));
  expect(input).toHaveValue("Wool");
});
