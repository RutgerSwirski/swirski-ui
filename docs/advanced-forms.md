# Advanced form controls

Install `@swirski/ui` and import `@swirski/ui/styles.css`. The source registry entries are `combobox`, `multi-select`, and `number-input`.

## Choosing and submitting values

- Combobox selects one application value, or `null` when empty. MultiSelect takes an array of existing option values. Use TagPicker when users can create free-form tags.
- Options use unique string values. Pass labelled groups as `{ label, options }`. With asynchronous options, keep the selected option’s label in the options when possible. Pass `filter={false}` when the application filters results, and use `search`, `onSearchChange` and `loading` to coordinate results with the query.
- Combobox shows the selected label while closed and the search query while open, including when search is controlled independently. Closing or clearing the search leaves the selected value intact. If an async response temporarily omits a selected option, the last known label is retained. An unknown value with no known label displays its value.
- Arrow keys move the active option without taking focus from the search input. Enter selects or toggles it. When the popup is open without an active option, Enter leaves the selection unchanged and does not submit the form. When closed, Enter follows ordinary form behavior. Escape closes the list, and Tab leaves the input. Selection is suspended during IME composition. MultiSelect’s remove and clear buttons return focus to the input.
- Supply `name` for native submission and `form` when the form lives elsewhere. MultiSelect sends repeated values under the same name. The search string is never submitted. Required validation uses the visible input and checks whether a choice exists. Disabled inputs and their values are excluded.
- Native reset restores uncontrolled defaults. With controlled values, reset the application state through the form’s reset handler or the form library. Label each control with FieldLabel or native label markup.

## Number editing

NumberInput accepts an optional sign, ASCII digits and a period. It preserves editing strings such as `-` and `0.`. It accepts negative values and leading decimal points. Comma decimals, grouping separators and scientific notation are unsupported. Some mobile keyboards use localized decimal keys, so check the intended devices. Numeric values use JavaScript’s finite number range and precision.

Use `min`, `max`, numeric `step`, and `precision` for browser validation. A numeric step uses the minimum as its base when provided, otherwise zero. The default `step="any"` allows any decimal and uses one for the optional stepper increment. Steppers align to the step grid and stop at bounds. Editing does not round or clamp.

NumberInput reports a parsed number or `null` through `onValueChange`. In controlled mode the supplied value is authoritative on each render. A draft such as `0.` remains visible while it represents that value. A rejected proposal or external value that differs from the draft immediately replaces it, including while focused. Apply accepted changes synchronously if the draft spelling should survive. A controlled owner that keeps a nonempty value also rejects an intermediate draft that parses to `null`.

Native submission uses the visible decimal spelling, so `0.` and `0` both submit the numeric value zero before blur. Invalid nonempty syntax such as `-` fails native validation and is omitted from direct `FormData` reads. An empty optional field submits an empty string. `FormData` itself does not run constraint validation, so call `checkValidity()` if you construct it directly. Blur normalizes valid controlled drafts and leaves invalid text visible for correction. Steppers propose their next value through the same controlled contract.

Native reset clears the draft and restores the uncontrolled default. For controlled values, application resets and React Hook Form’s `reset` and `setValue` replace incompatible drafts immediately. A same-number update can preserve an equivalent spelling while focused because the numeric prop is unchanged. Use native reset or remount the field if a same-number reset must discard that spelling.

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
