import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { FilterBar } from "./filter-bar";
import { ImageGallery } from "./image-gallery";
import { KeyValueItem, KeyValueList } from "./key-value-list";
import { MediaUploadField } from "./media-upload-field";
import { TagPicker } from "./tag-picker";

afterEach(() => vi.restoreAllMocks());

it("adds unique tags, removes them, and submits repeated native values", () => {
  render(<form data-testid="form"><TagPicker name="materials" label="Materials" suggestions={["Denim", "Canvas"]} /></form>);
  const input = screen.getByRole("textbox", { name: "Materials" });
  fireEvent.change(input, { target: { value: "Denim" } });
  fireEvent.keyDown(input, { key: "Enter" });
  fireEvent.change(input, { target: { value: "denim" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(new FormData(screen.getByTestId("form") as HTMLFormElement).getAll("materials")).toEqual(["Denim"]);
  fireEvent.click(screen.getByRole("button", { name: "Remove Denim" }));
  expect(input).toHaveFocus();
  expect(new FormData(screen.getByTestId("form") as HTMLFormElement).getAll("materials")).toEqual([]);
});

it("resets uncontrolled tags and the query while respecting controlled ownership and IME", async () => {
  const ref = vi.fn();
  const { rerender } = render(<form data-testid="form">
    <TagPicker name="tags" label="Tags" defaultValue={["First"]} />
    <TagPicker name="controlled" label="Controlled" value={["Owner"]} onValueChange={ref} />
  </form>);
  const input = screen.getByRole("textbox", { name: "Tags" });
  const form = screen.getByTestId("form") as HTMLFormElement;
  fireEvent.change(input, { target: { value: "日本語" } });
  fireEvent.keyDown(input, { key: "Enter", isComposing: true });
  expect(new FormData(form).getAll("tags")).toEqual(["First"]);
  fireEvent.keyDown(input, { key: "Enter" });
  expect(new FormData(form).getAll("tags")).toEqual(["First", "日本語"]);
  await act(async () => form.reset());
  expect(new FormData(form).getAll("tags")).toEqual(["First"]);
  expect(new FormData(form).getAll("controlled")).toEqual(["Owner"]);
  expect(ref).not.toHaveBeenCalled();
  rerender(<form data-testid="form"><TagPicker name="tags" label="Tags" defaultValue={["First"]} /></form>);
  expect(input).toHaveValue("");
});

it("navigates the gallery from controls and fullscreen keyboard input", () => {
  render(<ImageGallery items={["one", "two"]} renderImage={({ item }) => <span>{item}</span>} label="Piece photos" />);
  fireEvent.click(screen.getByRole("button", { name: "Next image" }));
  expect(screen.getByText("2 / 2")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Open fullscreen image" }));
  const dialog = screen.getByRole("dialog", { name: "Piece photos" });
  fireEvent.keyDown(dialog, { key: "ArrowLeft" });
  expect(screen.getAllByText("1 / 2")).toHaveLength(2);
});

it("keeps thumbnails accessible and restores focus after closing a zoomed gallery", async () => {
  render(<ImageGallery zoom items={["one", "two"]} renderImage={({ item }) => <span>{item}</span>} />);
  fireEvent.click(screen.getByRole("button", { name: "Show image 2" }));
  expect(screen.getByRole("button", { name: "Show image 2" })).toHaveAttribute("aria-current", "true");
  const opener = screen.getByRole("button", { name: "Open fullscreen image" });
  fireEvent.click(opener);
  fireEvent.click(screen.getByRole("button", { name: "Zoom" }));
  fireEvent.click(screen.getByRole("button", { name: "Close fullscreen image" }));
  await waitFor(() => expect(opener).toHaveFocus());
  fireEvent.click(opener);
  expect(screen.getByRole("button", { name: "Zoom" })).toHaveAttribute("aria-pressed", "false");
});

it("bounds fullscreen panning and stops tracking a cancelled pointer", () => {
  render(<ImageGallery zoom items={["one"]} renderImage={({ item }) => <span>{item}</span>} />);
  fireEvent.click(screen.getByRole("button", { name: "Open fullscreen image" }));
  fireEvent.click(screen.getByRole("button", { name: "Zoom" }));
  const viewport = screen.getByRole("dialog").querySelector<HTMLDivElement>(".cursor-grab")!;
  const image = viewport.firstElementChild as HTMLDivElement;
  Object.defineProperty(viewport, "setPointerCapture", { value: vi.fn() });
  Object.defineProperties(image, { offsetWidth: { value: 200 }, offsetHeight: { value: 120 } });
  fireEvent.pointerDown(viewport, { pointerId: 1, button: 0, clientX: 10, clientY: 10 });
  fireEvent.pointerMove(viewport, { pointerId: 1, clientX: 500, clientY: -500 });
  const bounded = image.style.transform;
  expect(bounded).toBe("translate(25%, -25%) scale(1.5)");
  fireEvent.pointerCancel(viewport, { pointerId: 1 });
  fireEvent.pointerMove(viewport, { pointerId: 1, clientX: 50, clientY: 50 });
  expect(image.style.transform).toBe(bounded);
});

it("clamps indices, respects rejected navigation and dismisses when the collection empties", async () => {
  const change = vi.fn();
  const gallery = (items: string[], index: number) => <ImageGallery zoom items={items} index={index}
    onIndexChange={change} renderImage={({ item, fullscreen }) => fullscreen
      ? <span tabIndex={0}>{item}</span> : <span>{item}</span>} />;
  const { rerender } = render(gallery(["one", "two"], -3));
  const open = screen.getByRole("button", { name: "Open fullscreen image" });
  fireEvent.click(open);
  const dialog = screen.getByRole("dialog");
  fireEvent.keyDown(dialog.querySelector("span[tabindex]")!, { key: "ArrowRight" });
  expect(change).not.toHaveBeenCalled();
  fireEvent.keyDown(dialog, { key: "ArrowRight" });
  expect(change).toHaveBeenCalledWith(1);
  expect(dialog).toHaveTextContent("1 / 2");
  rerender(gallery(["one", "two"], 20));
  expect(dialog).toHaveTextContent("2 / 2");
  fireEvent.click(screen.getByRole("button", { name: "Zoom" }));
  const viewport = screen.getByRole("group", { name: /use arrow keys to pan/i });
  fireEvent.keyDown(viewport, { key: "ArrowRight" });
  expect(viewport.firstElementChild).toHaveStyle({ transform: "translate(-5%, 0%) scale(1.5)" });
  rerender(gallery(["one"], 20));
  expect(dialog).toHaveTextContent("1 / 1");
  expect(screen.getByRole("button", { name: "Zoom" })).toHaveAttribute("aria-pressed", "false");
  rerender(gallery([], 20));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  await waitFor(() => expect(open).toHaveFocus());
  expect(open).toHaveAttribute("aria-disabled", "true");
});

it("keeps filter values app-owned while exposing responsive count and reset", () => {
  const reset = vi.fn();
  render(<FilterBar activeCount={2} search={<input aria-label="Search" />} onReset={reset}><select aria-label="Status" /></FilterBar>);
  expect(screen.getByRole("button", { name: "Filters (2)" })).toHaveAttribute("aria-expanded", "false");
  fireEvent.click(screen.getByRole("button", { name: "Reset" }));
  expect(reset).toHaveBeenCalledOnce();
});

it("renders semantic labeled values in aligned layout", () => {
  render(<KeyValueList layout="aligned"><KeyValueItem label="Year" value="2026" /></KeyValueList>);
  expect(screen.getByText("Year").tagName).toBe("DT");
  expect(screen.getByText("2026").tagName).toBe("DD");
});

it("uploads selected files, reports progress, retries failures, and removes items", async () => {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:preview");
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined);
  const upload = vi.fn()
    .mockRejectedValueOnce(new Error("Try again"))
    .mockResolvedValueOnce({ url: "https://example.com/photo.jpg" });
  render(<MediaUploadField label="Photos" onUpload={upload} />);
  const input = screen.getByLabelText("Photos");
  fireEvent.change(input, { target: { files: [new File(["image"], "photo.jpg", { type: "image/jpeg" })] } });
  expect(await screen.findByText("Try again")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Retry photo.jpg" }));
  await waitFor(() => expect(upload).toHaveBeenCalledTimes(2));
  fireEvent.click(screen.getByRole("button", { name: "Remove photo.jpg" }));
  expect(screen.queryByText("photo.jpg")).not.toBeInTheDocument();
});

it("blocks disabled interactions and omits both fields from form data", () => {
  const onChange = vi.fn();
  const upload = vi.fn();
  render(<form data-testid="form">
    <TagPicker name="tags" label="Tags" defaultValue={["Denim"]} disabled />
    <MediaUploadField disabled label="Photos" name="photos" onValueChange={onChange} onUpload={upload}
      defaultValue={[
        { id: "existing", name: "Existing", url: "/existing.jpg", status: "success" },
        { id: "failed", name: "Failed", status: "error" },
      ]} />
  </form>);
  const file = new File(["image"], "photo.jpg", { type: "image/jpeg" });
  expect(screen.getByLabelText("Photos")).toBeDisabled();
  fireEvent.change(screen.getByLabelText("Photos"), { target: { files: [file] } });
  fireEvent.drop(screen.getByText("Drag files here"), { dataTransfer: { files: [file] } });
  expect(screen.getByRole("button", { name: "Retry Failed" })).toBeDisabled();
  expect(screen.getByRole("button", { name: "Move Existing later" })).toBeDisabled();
  expect(screen.getAllByRole("button", { name: /Remove (Existing|Failed)/ }).every((button) => button.hasAttribute("disabled"))).toBe(true);
  expect([...new FormData(screen.getByTestId("form") as HTMLFormElement)]).toEqual([]);
  expect(onChange).not.toHaveBeenCalled();
  expect(upload).not.toHaveBeenCalled();
});

it("validates extensions, MIME types and wildcards through selection and drop", () => {
  vi.spyOn(URL, "createObjectURL").mockImplementation((file) => `blob:${(file as File).name}`);
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined);
  render(<MediaUploadField label="Media" accept=".JPG, application/pdf, video/*" />);
  const invalid = new File(["x"], "blocked.exe", { type: "application/octet-stream" });
  fireEvent.change(screen.getByLabelText("Media"), { target: { files: [invalid, new File(["x"], "scan.JPG")] } });
  fireEvent.drop(screen.getByText("Drag files here"), { dataTransfer: { files: [
    invalid,
    new File(["x"], "scan.pdf", { type: "application/pdf" }),
    new File(["x"], "video.mp4", { type: "video/mp4" }),
  ] } });
  expect(screen.queryByText("blocked.exe")).not.toBeInTheDocument();
  for (const name of ["scan.JPG", "scan.pdf", "video.mp4"]) expect(screen.getByText(name)).toBeVisible();
});

it("replaces a single file, aborts stale callbacks, and revokes only owned previews", async () => {
  vi.spyOn(URL, "createObjectURL").mockImplementation((file) => `blob:${(file as File).name}`);
  const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined);
  const tasks: { signal: AbortSignal; onProgress: (value: number) => void; finish: (result: { url: string }) => void }[] = [];
  const changed = vi.fn();
  const { unmount } = render(<MediaUploadField multiple={false} maxFiles={1} label="Photos" onValueChange={changed}
    defaultValue={[{ id: "external", name: "Existing", status: "success", previewUrl: "blob:external" }]}
    onUpload={(_file, callbacks) => new Promise((finish) => tasks.push({ ...callbacks, finish }))} />);
  const input = screen.getByLabelText("Photos");
  for (const name of ["old.jpg", "new.jpg"]) {
    fireEvent.change(input, { target: { files: [new File(["x"], name, { type: "image/jpeg" })] } });
  }
  expect(tasks[0].signal.aborted).toBe(true);
  expect(revoke).toHaveBeenCalledWith("blob:old.jpg");
  changed.mockClear();
  await act(async () => {
    tasks[0].onProgress(95);
    tasks[0].finish({ url: "/stale.jpg" });
  });
  expect(changed).not.toHaveBeenCalled();
  expect(screen.getByText("new.jpg")).toBeVisible();
  unmount();
  expect(tasks[1].signal.aborted).toBe(true);
  expect(revoke.mock.calls.flat()).toEqual(["blob:old.jpg", "blob:new.jpg"]);
});

it("keeps a newer retry abortable after the superseded attempt settles", async () => {
  const tasks: { signal: AbortSignal; finish: (result: { url: string }) => void }[] = [];
  const item = { id: "photo", name: "photo.jpg", status: "error" as const, file: new File(["x"], "photo.jpg") };
  const changed = vi.fn();
  const { unmount } = render(<MediaUploadField label="Photos" value={[item]} onValueChange={changed}
    onUpload={(_file, { signal }) => new Promise((finish) => tasks.push({ signal, finish }))} />);
  fireEvent.click(screen.getByRole("button", { name: "Retry photo.jpg" }));
  fireEvent.click(screen.getByRole("button", { name: "Retry photo.jpg" }));
  expect(tasks[0].signal.aborted).toBe(true);
  changed.mockClear();
  await act(async () => tasks[0].finish({ url: "/stale.jpg" }));
  expect(changed).not.toHaveBeenCalled();
  unmount();
  expect(tasks[1].signal.aborted).toBe(true);
});

it("associates hint and validation error with the native file input", async () => {
  render(<MediaUploadField label="Cover photo" hint="Choose a PNG" accept="image/png" />);
  const input = screen.getByLabelText("Cover photo");
  expect(input).toHaveAccessibleName("Cover photo");
  expect(input).toHaveAccessibleDescription("Choose a PNG");
  fireEvent.change(input, { target: { files: [new File(["x"], "bad.txt", { type: "text/plain" })] } });
  expect(input).toHaveAttribute("aria-invalid", "true");
  expect(input).toHaveAccessibleDescription("Choose a PNG Check file types and limits.");
});

it("waits for controlled acceptance before allocating resources and lets active uploads finish while disabled", async () => {
  const create = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:owned");
  const revoke = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined);
  const changed = vi.fn();
  let signal!: AbortSignal;
  let finish!: (result: { url: string }) => void;
  const upload = vi.fn((_file: File, context: { signal: AbortSignal }) => {
    signal = context.signal;
    return new Promise<{ url: string }>((resolve) => { finish = resolve; });
  });
  const field = (value: Parameters<NonNullable<React.ComponentProps<typeof MediaUploadField>["onValueChange"]>>[0], disabled = false) =>
    <MediaUploadField label="Photos" value={value} disabled={disabled} onUpload={upload} onValueChange={changed} />;
  const { rerender } = render(field([]));
  const input = screen.getByLabelText("Photos");
  for (const name of ["ignored.png", "delayed.png"]) {
    fireEvent.change(input, { target: { files: [new File(["x"], name, { type: "image/png" })] } });
  }
  expect(upload).not.toHaveBeenCalled();
  expect(create).not.toHaveBeenCalled();
  const accepted = changed.mock.lastCall![0];
  rerender(field(accepted));
  expect(upload).toHaveBeenCalledOnce();
  expect(create).toHaveBeenCalledOnce();
  rerender(field(accepted, true));
  expect(signal.aborted).toBe(false);
  await act(async () => finish({ url: "/uploaded.png" }));
  expect(changed.mock.lastCall?.[0][0]).toMatchObject({ status: "success", url: "/uploaded.png" });
  rerender(field([]));
  expect(revoke).toHaveBeenCalledWith("blob:owned");
});

it("aborts external removal and ignores later progress", async () => {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:owned");
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined);
  const changed = vi.fn();
  const upload = vi.fn(() => new Promise<{ url: string }>(() => {}));
  const field = (value: React.ComponentProps<typeof MediaUploadField>["value"]) =>
    <MediaUploadField label="Photos" value={value} onUpload={upload} onValueChange={changed} />;
  const { rerender } = render(field([]));
  fireEvent.change(screen.getByLabelText("Photos"), { target: { files: [new File(["x"], "chosen.png", { type: "image/png" })] } });
  rerender(field(changed.mock.lastCall![0]));
  const { signal, onProgress } = (upload.mock.calls as unknown as [File, { signal: AbortSignal; onProgress: (value: number) => void }][]) [0][1];
  rerender(field([]));
  expect(signal.aborted).toBe(true);
  changed.mockClear();
  onProgress(80);
  expect(changed).not.toHaveBeenCalled();
});
