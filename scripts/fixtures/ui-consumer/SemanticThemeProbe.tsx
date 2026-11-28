"use client";

import { useState } from "react";
import { Alert, Button, Card, CardContent, CardTitle, Select, Dialog, DialogClose, DialogContent, DialogTitle,
  InputField, SwirskiProvider, createSwirskiTheme, swirskiThemePresets } from "@swirski/ui";

const overrides = createSwirskiTheme({
  primitive: { spacingUnit: "3px", typography: { scale: 1.2 }, motion: { standard: "180ms" } },
  semantic: {
    danger: "#ab1637", disabled: "#e8ecf2", onDisabled: "#4c5564",
    success: "#1f6749", onSuccess: "#ffffff",
  },
  components: { button: { radius: "14px" }, card: { padding: "19px" } },
});

export function SemanticThemeProbe() {
  const [dark, setDark] = useState(false);
  return (
    <main>
      <h1>Semantic theme checks</h1>
      <Button data-themed="standalone">Provider-free control</Button>
      <SwirskiProvider><Button data-themed="classic">Classic control</Button></SwirskiProvider>
      <SwirskiProvider theme={swirskiThemePresets.industrial}>
        <Alert tone="information">Industrial notice</Alert>
        <Button data-themed="industrial">Industrial control</Button>
      </SwirskiProvider>
      <SwirskiProvider theme={swirskiThemePresets.minimal} colorScheme={dark ? "dark" : "light"}>
        <Button onClick={() => setDark((previous) => !previous)}>Toggle custom scheme</Button>
        <SwirskiProvider theme={overrides}>
          <Button data-themed="primary">Custom control</Button>
          <Card data-themed="card"><CardContent data-themed="card-content"><CardTitle data-themed="card-heading">Custom card</CardTitle></CardContent></Card>
          <InputField label="Theme draft" error="Resolve the draft error" data-themed="invalid" />
          <InputField label="Disabled field" disabled data-themed="disabled" />
          <Alert tone="success">Saved</Alert>
          <Select aria-label="Theme option" options={[{ value: "first", label: "First" }]} />
          <Dialog defaultOpen>
            <DialogContent data-themed="portal">
              <DialogTitle>Theme portal</DialogTitle>
              <DialogClose>Close theme portal</DialogClose>
            </DialogContent>
          </Dialog>
        </SwirskiProvider>
      </SwirskiProvider>
    </main>
  );
}
