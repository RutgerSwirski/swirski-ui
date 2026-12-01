"use client";

import { useCallback, useState } from "react";
import { createPortal } from "react-dom";
import {
  Accordion, AccordionItem, AccordionTrigger, AccordionContent, Button, Card,
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle, AlertDialogTrigger,
  Checkbox, CursorPicker, CursorProvider, Dialog, DialogClose, DialogContent, DialogTitle, DialogTrigger,
  Drawer, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger,
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
  InputField, Loader, Skeleton, Popover, PopoverContent, PopoverTrigger, RadioGroup, Select,
  MobileMenu, MobileMenuClose, MobileMenuContent, MobileMenuTrigger,
  Slider, SwirskiProvider, Switch, Tabs, TabsContent, TabsList, TabsTrigger,
  ThemeToggle, Tooltip, useLocalStorage,
} from "@swirski/ui";

const options = [{ value: "blue", label: "Blue" }, { value: "red", label: "Red" }];

function ConfirmationProbe() {
  const [open, setOpen] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  const [submissions, setSubmissions] = useState(0);
  return <SwirskiProvider theme={{ colorSurface: "#fdf1df" }}>
    <form id="alert-probe-form" onSubmit={(event) => {
      event.preventDefault();
      setSubmissions((count) => count + 1);
    }}>
      <AlertDialog open={open} onOpenChange={(next) => { if (!pending) setOpen(next); }}>
        <AlertDialogTrigger asChild><Button>Delete archived piece</Button></AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Delete the archived piece?</AlertDialogTitle>
          <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
          <AlertDialogAction form="alert-probe-form" loading={pending} closeOnAction={false} onClick={async () => {
            setPending(true);
            await new Promise((resolve) => setTimeout(resolve, 350));
            setPending(false);
            setAttempts(attempts + 1);
            if (attempts === 0) setError(true);
            else setOpen(false);
          }}>Confirm deletion</AlertDialogAction>
          <AlertDialogCancel form="alert-probe-form" disabled={pending} />
          {error && <p role="status">Deletion failed</p>}
        </AlertDialogContent>
      </AlertDialog>
      <output data-alert-attempts>{attempts}</output>
      <output data-alert-submissions>{submissions}</output>
    </form>
  </SwirskiProvider>;
}

function Menu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Archive</DropdownMenuItem>
        <DropdownMenuItem disabled>Blocked</DropdownMenuItem>
        <DropdownMenuItem>Rename</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function StorageProbe() {
  const [count, setCount, reset] = useLocalStorage("swirski-fixture-count", 0);
  const [peer] = useLocalStorage("swirski-fixture-count", 0);
  return (
    <section aria-label="Storage state checks">
      <Button onClick={() => { setCount((count) => count + 1); setCount((count) => count + 1); }}>Increment storage twice</Button>
      <Button onClick={reset}>Reset storage</Button>
      <output data-storage-count>{count}</output>
      <output data-storage-peer>{peer}</output>
    </section>
  );
}

function NativeStateProbe() {
  const [requests, setRequests] = useState(0);
  return (
    <section aria-label="Native control state checks">
      <Accordion>
        <AccordionItem name="native-fixture" defaultOpen>
          <AccordionTrigger>First grouped item</AccordionTrigger>
          <AccordionContent>First grouped details</AccordionContent>
        </AccordionItem>
        <AccordionItem name="native-fixture">
          <AccordionTrigger>Second grouped item</AccordionTrigger>
          <AccordionContent>Second grouped details</AccordionContent>
        </AccordionItem>
        <AccordionItem name="native-fixture" open={false} onOpenChange={() => setRequests((n) => n + 1)}>
          <AccordionTrigger>Controlled grouped item</AccordionTrigger>
          <AccordionContent>Controlled grouped details</AccordionContent>
        </AccordionItem>
      </Accordion>
      <output data-native-requests>{requests}</output>
      <Checkbox label="Controlled mixed input" checked={false} indeterminate onChange={() => {}} />
    </section>
  );
}

export function InteractionProbe({ initiallyOpen = false, siblings = false }) {
  const [moreOptions, setMoreOptions] = useState(true);
  const [submitted, setSubmitted] = useState("");
  const [scheme, setScheme] = useState<"light" | "dark">("light");
  return (
    <SwirskiProvider colorScheme={scheme}>
      <main>
        <h1>Interaction checks</h1>
        <Button>Background action</Button>
        <MobileMenu>
          <MobileMenuTrigger />
          <MobileMenuContent>
            <MobileMenuClose>Close mobile menu</MobileMenuClose>
          </MobileMenuContent>
        </MobileMenu>
        <Dialog defaultOpen={initiallyOpen || siblings}>
          <DialogTrigger>Open dialog</DialogTrigger>
          <DialogContent>
            <DialogTitle>Parent dialog</DialogTitle>
            <Drawer defaultOpen={initiallyOpen}>
              <DrawerTrigger>Open drawer</DrawerTrigger>
              <DrawerContent>
                <DrawerTitle>Child drawer</DrawerTitle>
                <Popover>
                  <PopoverTrigger>Open popover</PopoverTrigger>
                  <PopoverContent aria-label="Nested popover">
                    <Select aria-label="Nested color" options={options} />
                    <Menu />
                    <Button>After menu</Button>
                  </PopoverContent>
                </Popover>
                <DrawerClose>Done with drawer</DrawerClose>
              </DrawerContent>
            </Drawer>
            <DialogClose>Done with dialog</DialogClose>
          </DialogContent>
        </Dialog>
        {siblings && (
          <Dialog defaultOpen>
            <DialogContent>
              <DialogTitle>Sibling dialog</DialogTitle>
              <DialogClose>Close sibling</DialogClose>
            </DialogContent>
          </Dialog>
        )}
        <Menu />
        <Button>After standalone menu</Button>
        <Tooltip content="Changes are saved immediately.">
          <Button>Save changes</Button>
        </Tooltip>
        <form onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(String(new FormData(event.currentTarget).get("color")));
        }}>
          <label htmlFor="fixture-color">Color</label>
          <Select id="fixture-color" name="color" required defaultValue="" options={moreOptions ? options : options.slice(0, 1)} />
          <Button type="submit">Submit color</Button>
          <Button type="reset">Reset color</Button>
          <output>{submitted}</output>
        </form>
        <button type="button" data-shrink="" onClick={() => setMoreOptions(false)}>Shrink options</button>
        <Accordion>
          <AccordionItem>
            <AccordionTrigger>Disclosure heading</AccordionTrigger>
            <AccordionContent>Disclosure body</AccordionContent>
          </AccordionItem>
        </Accordion>
        <Tabs defaultValue="one">
          <TabsList aria-label="Sample tabs">
            <TabsTrigger value="one">One</TabsTrigger>
            <TabsTrigger value="two">Two</TabsTrigger>
          </TabsList>
          <TabsContent value="one">First tab</TabsContent>
          <TabsContent value="two">Second tab</TabsContent>
        </Tabs>
        <NativeStateProbe />
        <StorageProbe />
        <Checkbox label="Accept terms" />
        <Switch label="Notifications" />
        <ThemeToggle colorScheme={scheme} onColorSchemeChange={setScheme} />
        <RadioGroup aria-label="Size" name="sample-size" options={[{ value: "small", label: "Small" }, { value: "large", label: "Large" }]} />
        <Slider aria-label="Volume" />
        <InputField label="Email" />
        <CursorProvider>
          <CursorPicker />
          <Button data-motion-demo>Motion demo</Button>
        </CursorProvider>
        <ConfirmationProbe />
        <div data-motion-fixture>
          <Card>
            <span data-consumer-motion style={{ transition: "opacity 1s" }}>Consumer content</span>
          </Card>
          <Loader label="Loading dots" />
          <Loader variant="pixel-bars" label="Loading bars" />
          <Loader variant="pixel-blocks" label="Loading blocks" />
          <Loader variant="pixel-scan" label="Loading scan" />
          <Skeleton />
        </div>
      </main>
    </SwirskiProvider>
  );
}

export function ShadowModalProbe({ drawer = false }) {
  const Modal = drawer ? Drawer : Dialog;
  const Trigger = drawer ? DrawerTrigger : DialogTrigger;
  const Content = drawer ? DrawerContent : DialogContent;
  const Title = drawer ? DrawerTitle : DialogTitle;
  const [shadow, setShadow] = useState<ShadowRoot | null>(null);
  const mount = useCallback((host: HTMLDivElement | null) => {
    if (host) setShadow(host.shadowRoot ?? host.attachShadow({ mode: "open" }));
  }, []);

  return (
    <>
      <button data-document-background>Document background</button>
      <div data-shadow-modal-host ref={mount} />
      {shadow && createPortal(
        <SwirskiProvider>
          <Modal>
            <Trigger data-shadow-modal-trigger>Open shadow modal</Trigger>
            <Content>
              <Title>Shadow modal</Title>
              <button type="button">First shadow action</button>
              <button type="button">Last shadow action</button>
            </Content>
          </Modal>
        </SwirskiProvider>,
        shadow,
      )}
    </>
  );
}
