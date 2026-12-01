"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Button, Checkbox, Combobox, Field, FieldDescription, FieldError, FieldLabel, Input, MultiSelect, NumberInput,
  RadioGroup, Select, Slider, Switch, SwirskiProvider, Textarea,
} from "@swirski/ui";

const plans = [{ value: "basic", label: "Basic" }, { value: "pro", label: "Pro" }];
const advancedSchema = z.object({
  material: z.string().nullable().refine(Boolean, "Choose a material"),
  finishes: z.array(z.string()).min(1, "Choose a finish"),
  weight: z.number().min(-10).max(10).nullable().refine((value) => value !== null, "Enter weight"),
});
type AdvancedValues = z.infer<typeof advancedSchema>;

function AdvancedForm() {
  const [receipt, setReceipt] = useState("");
  const { control, handleSubmit, reset, setValue } = useForm<AdvancedValues>({
    resolver: zodResolver(advancedSchema),
    defaultValues: { material: null, finishes: [], weight: null },
  });
  return <form aria-label="Advanced order" noValidate onSubmit={handleSubmit((values) => setReceipt(JSON.stringify(values)))}>
    <Controller control={control} name="material" render={({ field: { onChange, ...field }, fieldState }) =>
      <Field required><FieldLabel>Order material</FieldLabel>
        <Combobox {...field} options={plans} onValueChange={onChange} />
        {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
      </Field>} />
    <Controller control={control} name="finishes" render={({ field: { onChange, ...field }, fieldState }) =>
      <Field required><FieldLabel>Order finishes</FieldLabel>
        <MultiSelect {...field} options={plans} onValueChange={onChange} clearable />
        {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
      </Field>} />
    <Controller control={control} name="weight" render={({ field: { onChange, ...field }, fieldState }) =>
      <Field required><FieldLabel>Order weight</FieldLabel>
        <NumberInput {...field} min={-10} max={10} step={0.1} steppers onValueChange={onChange} />
        {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
      </Field>} />
    <Button type="submit">Save advanced order</Button>
    <Button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => setValue("weight", 2)}>Set weight to two</Button>
    <Button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => reset({ material: null, finishes: [], weight: 0 })}>Reset advanced order</Button>
    <output data-advanced-receipt>{receipt}</output>
  </form>;
}

function ControlledControls() {
  const [number, setNumber] = useState<number | null>(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState("ready");
  const [receipt, setReceipt] = useState("");
  return <form aria-label="Controlled fields" onSubmit={(event) => {
    event.preventDefault();
    setReceipt(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
  }}>
    <Combobox aria-label="Controlled choice" name="choice" value={selected} onValueChange={setSelected}
      search={query} onSearchChange={setQuery} required
      options={mode === "replace" ? [{ value: "next", label: "Replacement" }] :
        [...plans, { value: "unavailable", label: "Unavailable choice", disabled: true }]}
      loading={mode === "loading"} disabled={mode === "disabled"} readOnly={mode === "readonly"} />
    <NumberInput aria-label="Controlled number" name="number" value={number}
      onValueChange={(next) => { if (next === 0 || next === null) setNumber(next); }} steppers />
    {["ready", "replace", "loading", "disabled", "readonly"].map((item) =>
      <Button key={item} type="button" onMouseDown={(event) => event.preventDefault()}
        onClick={() => setMode(item)}>Options {item}</Button>)}
    <Button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => setNumber(2)}>Replace number</Button>
    <Button type="reset" onMouseDown={(event) => event.preventDefault()} onClick={() => setNumber(0)}>Reset controlled number</Button>
    <Button type="submit">Submit controlled fields</Button>
    <output data-controlled-receipt>{receipt}</output>
  </form>;
}
const schema = z.object({
  email: z.email("Enter an email address"),
  plan: z.string().min(1, "Choose a plan"),
});
type Account = z.infer<typeof schema>;

function AccountForm() {
  const [receipt, setReceipt] = useState("");
  const { control, register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Account>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", plan: "" },
  });
  return (
    <form aria-label="Account" noValidate onSubmit={handleSubmit(async (account) => {
      await new Promise((resolve) => setTimeout(resolve, 350));
      setReceipt(JSON.stringify(account));
    })}>
      <Field required>
        <FieldLabel>Account email</FieldLabel>
        <Input type="email" {...register("email")} />
        {errors.email && <FieldError>{errors.email.message}</FieldError>}
      </Field>
      <Controller
        control={control}
        name="plan"
        render={({ field, fieldState }) => (
          <Field required>
            <FieldLabel>Account plan</FieldLabel>
            <Select name={field.name} value={field.value} onValueChange={field.onChange}
              onBlur={field.onBlur} triggerRef={field.ref} options={plans} />
            {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
          </Field>
        )}
      />
      <Button type="submit" loading={isSubmitting}>Save account</Button>
      <output data-account-receipt>{receipt}</output>
    </form>
  );
}

export function FormProbe() {
  const [receipt, setReceipt] = useState("");
  const [dark, setDark] = useState(false);
  return (
    <SwirskiProvider colorScheme={dark ? "dark" : "light"} theme={{ colorRed: "#a31157" }}>
      <main>
        <h1>Form checks</h1>
        <Button onClick={() => setDark((current) => !current)}>Change theme</Button>
        <form id="order-form" aria-label="Order" onSubmit={(event) => {
          event.preventDefault();
          setReceipt(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
        }}>
          <Field required>
            <FieldLabel>Order email</FieldLabel>
            <Input name="email" type="email" />
            <FieldDescription>Receipt address</FieldDescription>
          </Field>
          <Field required>
            <FieldLabel>Delivery method</FieldLabel>
            <RadioGroup name="delivery" options={[
              { value: "post", label: "Post", description: "Two days" },
              { value: "express", label: "Express" },
              { value: "collect", label: "Collect", disabled: true },
            ]} />
          </Field>
          <Field required>
            <FieldLabel>Order plan</FieldLabel>
            <Select name="plan" defaultValue="" options={plans} />
          </Field>
          <Field disabled>
            <FieldLabel>Unavailable</FieldLabel>
            <Input name="unavailable" defaultValue="ignored" />
          </Field>
          <Field readOnly>
            <FieldLabel>Currency</FieldLabel>
            <Input name="currency" defaultValue="EUR" />
          </Field>
          <Checkbox label="Gift wrap" name="gift" value="yes" defaultIndeterminate />
          <Field><FieldLabel>Order notes</FieldLabel><Textarea name="notes" defaultValue="Doorbell" /></Field>
          <Field><FieldLabel>Priority</FieldLabel><Slider name="priority" defaultValue={25} /></Field>
          <Switch label="Send updates" name="updates" value="yes" defaultChecked />
          <Button type="submit">Submit order</Button>
          <Button type="reset">Reset order</Button>
          <output data-order-receipt>{receipt}</output>
        </form>
        <Field>
          <FieldLabel>Reference</FieldLabel>
          <Input name="reference" form="order-form" defaultValue="REF-1" />
        </Field>
        <AccountForm />
        <AdvancedForm />
        <ControlledControls />
      </main>
    </SwirskiProvider>
  );
}
