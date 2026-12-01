# Advanced form controls

Install `@swirski/ui` and import `@swirski/ui/styles.css`. The source registry entries are `combobox`, `multi-select`, and `number-input`.

## Choosing and submitting values

- Combobox selects one application value, or `null` when empty. MultiSelect takes an array of existing option values. Use TagPicker when users can create free-form tags.
- Options use unique string values. Pass labelled groups as `{ label, options }`. With asynchronous options, keep the selected option’s label in the options when possible. Pass `filter={false}` when the application filters results, and use `search`, `onSearchChange` and `loading` to coordinate results with the query.
- Arrow keys move the active option without taking focus from the search input. Enter selects or toggles it. Escape closes the list, and Tab leaves the input. Selection is suspended during IME composition. MultiSelect’s remove and clear buttons return focus to the input.
- Supply `name` for native submission and `form` when the form lives elsewhere. MultiSelect sends repeated values under the same name. The search string is never submitted. Required validation uses the visible input and checks whether a choice exists. Disabled inputs and their values are excluded.
- Native reset restores uncontrolled defaults. With controlled values, reset the application state through the form’s reset handler or the form library. Label each control with FieldLabel or native label markup.

## Number editing

NumberInput accepts an optional sign, ASCII digits and a period. It preserves editing strings such as `-` and `0.`. It accepts negative values and leading decimal points. Comma decimals, grouping separators and scientific notation are unsupported. Some mobile keyboards use localized decimal keys, so check the intended devices. Numeric values use JavaScript’s finite number range and precision.

Use `min`, `max`, numeric `step`, and `precision` for browser validation. A numeric step uses the minimum as its base when provided, otherwise zero. The default `step="any"` allows any decimal and uses one for the optional stepper increment. Steppers align to the step grid and stop at bounds. Editing does not round or clamp. The field submits the entered decimal string. A controlled NumberInput reports parsed numbers or `null` and returns to the supplied value on blur.

## React Hook Form and Zod

Use Controller with typed defaults of `null`, `[]`, and `null` for Combobox, MultiSelect, and NumberInput. Map `onValueChange` to the controller’s `onChange` and forward `name`, `value`, `onBlur` and `ref`. The resolver receives values in those types. Validate required selections and numeric bounds in the Zod schema as well when the form uses `noValidate`.

```tsx
<Controller
  name="material"
  control={control}
  render={({ field: { onChange, ...field }, fieldState }) => (
    <Field required>
      <FieldLabel>Material</FieldLabel>
      <Combobox {...field} options={materials} onValueChange={onChange} />
      {fieldState.error && <FieldError>{fieldState.error.message}</FieldError>}
    </Field>
  )}
/>
```

Manual verification remains for VoiceOver with Safari, NVDA with Firefox, physical mobile keyboards, and IME workflows with actual input methods.
