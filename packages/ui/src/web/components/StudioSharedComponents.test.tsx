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
  expect(new FormData(screen.getByTestId("form") as HTMLFormElement).getAll("materials")).toEqual([]);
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
  fireEvent.click(screen.getByRole("button", { name: "Retry" }));
  await waitFor(() => expect(upload).toHaveBeenCalledTimes(2));
  fireEvent.click(screen.getByRole("button", { name: "Remove" }));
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
  expect(screen.getByRole("button", { name: "Retry" })).toBeDisabled();
  expect(screen.getByRole("button", { name: "Move Existing later" })).toBeDisabled();
  expect(screen.getAllByRole("button", { name: "Remove", exact: true }).every((button) => button.hasAttribute("disabled"))).toBe(true);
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
  fireEvent.click(screen.getByRole("button", { name: "Retry" }));
  fireEvent.click(screen.getByRole("button", { name: "Retry" }));
  expect(tasks[0].signal.aborted).toBe(true);
  changed.mockClear();
  await act(async () => tasks[0].finish({ url: "/stale.jpg" }));
  expect(changed).not.toHaveBeenCalled();
  unmount();
  expect(tasks[1].signal.aborted).toBe(true);
});
