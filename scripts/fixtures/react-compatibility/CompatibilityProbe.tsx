"use client";

import { useCallback, useEffect, useId, useRef, useState, version } from "react";
import {
  Button, Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger,
  Box, Stack, IconButton,
  Field, FieldDescription, FieldLabel, Input, Select, SwirskiProvider, ThemeToggle, Tooltip, swirskiThemePresets, createSwirskiTheme, type SwirskiTheme, type SwirskiThemeTokens, useControllableState, useLocalStorage,
} from "@swirski/ui";

const legacyKey: string = "--sw-color-blue";
type LegacyCssVariables = NonNullable<SwirskiTheme["cssVariables"]>;
const legacyVariables: LegacyCssVariables = { [legacyKey]: "#56317d" };
const legacyTheme: SwirskiTheme = createSwirskiTheme({
  colorOnBlue: "#ffffff",
  borderWidth: "3px",
  cssVariables: legacyVariables,
});
const readLegacyVariable = (name: string) => legacyVariables[name];
const legacyInkKey: keyof SwirskiThemeTokens = "colorInk";
void readLegacyVariable;
void legacyInkKey;

export function CompatibilityProbe() {
  const id = useId();
  const [batched, setBatched] = useControllableState({ defaultValue: 0 });
  const [stored] = useLocalStorage("swirski-compat-value", 0);
  const [effectRuns, setEffectRuns] = useState(0);
  const [showLink, setShowLink] = useState(true);
  const [refReport, setRefReport] = useState("");
  const [scheme, setScheme] = useState<"light" | "dark">("dark");
  const anchor = useRef<HTMLAnchorElement | null>(null);
  const nativeButton = useRef<HTMLElement>(null);
  const attached = useRef<HTMLElement | null>(null);
  const cleanupCount = useRef(0);
  const childDetachCount = useRef(0);
  const events = useRef<string[]>([]);
  const childRef = useCallback((node: HTMLAnchorElement | null) => {
    anchor.current = node;
    if (!node) childDetachCount.current += 1;
  }, []);
  const composedRef = useCallback((node: HTMLElement | null) => {
    attached.current = node;
    if (!node) return;
    return () => {
      cleanupCount.current += 1;
      attached.current = null;
    };
  }, []);

  useEffect(() => {
    setEffectRuns((count) => count + 1);
  }, []);

  function reportRefs() {
    setRefReport(JSON.stringify({
      linked: Boolean(anchor.current && anchor.current === attached.current),
      detached: anchor.current === null && attached.current === null,
      forwarded: nativeButton.current?.tagName ?? null,
      cleaned: cleanupCount.current,
      childDetached: childDetachCount.current,
      events: events.current,
    }));
  }

  return (
    <SwirskiProvider colorScheme="light">
      <main data-ready={effectRuns > 0} data-react-version={version} data-effect-runs={effectRuns}>
        <h1>React compatibility</h1>
        <Stack data-hydrated-layout="" as="section" gap="sm">
          <Box as="a" href="#details">Details</Box>
          <IconButton aria-label="Hydrated action">★</IconButton>
        </Stack>
        <SwirskiProvider theme={legacyTheme}><Button data-legacy-theme>Legacy theme probe</Button></SwirskiProvider>
        <SwirskiProvider theme={swirskiThemePresets.industrial} colorScheme="dark">
          <SwirskiProvider theme={{ components: { button: { radius: "7px" } } }}>
            <Button data-compat-theme>Hydrated theme probe</Button>
          </SwirskiProvider>
        </SwirskiProvider>
        <Field required controlId={id}>
          <FieldLabel>Hydration field</FieldLabel>
          <Input name="hydrated" />
          <FieldDescription>Hydrated field description</FieldDescription>
        </Field>
        <output data-hydration-id="">{id}</output>
        <output data-hydration-storage="">{stored}</output>
        <output data-batched-state="">{batched}</output>
        <Button onClick={() => { setBatched((n) => n + 1); setBatched((n) => n + 1); }}>Batch state changes</Button>
        {showLink && (
          <>
            <Button asChild ref={composedRef} onClick={() => events.current.push("slot")}>
              <a href="#compatibility" ref={childRef} onClick={() => events.current.push("child")}>Composed link</a>
            </Button>
            <Button ref={nativeButton}>Object ref target</Button>
          </>
        )}
        <Button onClick={reportRefs}>Check refs</Button>
        <Button onClick={() => setShowLink(false)}>Detach link</Button>
        <output data-ref-report="">{refReport}</output>
        <SwirskiProvider colorScheme={scheme} theme={{ colorFocus: "#ff00ff" }}>
          <ThemeToggle colorScheme={scheme} onColorSchemeChange={setScheme} />
          <div data-dialog-trigger-area="">
            <Dialog>
              <DialogTrigger>Open dialog</DialogTrigger>
              <DialogContent>
                <DialogTitle>Compatibility dialog</DialogTitle>
                <Tooltip asChild content="Tooltip description">
                  <Button>Help action</Button>
                </Tooltip>
                <Select
                  aria-label="Color"
                  defaultValue="blue"
                  options={[{ value: "blue", label: "Blue" }, { value: "red", label: "Red" }]}
                />
                <DialogClose>Close dialog</DialogClose>
              </DialogContent>
            </Dialog>
          </div>
        </SwirskiProvider>
      </main>
    </SwirskiProvider>
  );
}

// These examples are checked against the declarations from the packed package.
function verifyPolymorphicRefs() {
  const anchor = (element: HTMLAnchorElement | null) => { void element; };
  const button = (element: HTMLButtonElement | null) => { void element; };
  // @ts-expect-error The default dialog trigger renders a button.
  const invalidDefault = <DialogTrigger ref={anchor}>Invalid</DialogTrigger>;
  // @ts-expect-error The explicit anchor cannot receive a button ref.
  const invalidExplicit = <Button as="a" href="#" ref={button}>Invalid</Button>;
  return [
    <Box as="a" href="#" ref={anchor}>Box link</Box>,
    invalidDefault,
    invalidExplicit,
    <DialogTrigger asChild ref={anchor}><a href="#">Link trigger</a></DialogTrigger>,
    <Button as="a" href="#" ref={anchor}>Link button</Button>,
  ];
}
void verifyPolymorphicRefs;
