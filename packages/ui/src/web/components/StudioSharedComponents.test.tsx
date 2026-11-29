import { fireEvent, render, screen, waitFor } from "@testing-library/react";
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
