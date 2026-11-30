import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { NativeSelect } from "./select";
import { NativeFilterBar } from "./filter-bar";
import { LinkPagination } from "./pagination";
import { NavigationGroup, NavigationItem } from "./navigation-group";

it("preserves native form ownership, validation, disabled controls and reset", () => {
  render(<>
    <form id="filters" aria-label="Filters" />
    <label htmlFor="category">Category</label>
    <NativeSelect form="filters" id="category" name="category" required defaultValue="">
      <option value="">Select a category</option>
      <optgroup label="Clothing"><option value="jackets">Jackets</option></optgroup>
    </NativeSelect>
    <NativeSelect form="filters" name="disabled" disabled defaultValue="test"><option value="test">Test</option></NativeSelect>
  </>);
  const form = screen.getByRole<HTMLFormElement>("form", { name: "Filters" });
  const category = screen.getByRole<HTMLSelectElement>("combobox", { name: "Category" });
  expect(form.checkValidity()).toBe(false);
  fireEvent.change(category, { target: { value: "jackets" } });
  expect(form.checkValidity()).toBe(true);
  expect([...new FormData(form)]).toEqual([["category", "jackets"]]);
  form.reset();
  expect(category).toHaveValue("");
});

it("renders one native filter panel with clear and reset controls", () => {
  const { rerender } = render(<NativeFilterBar clearHref="/pieces" activeCount={2}><input aria-label="Search" /></NativeFilterBar>);
  expect(screen.getByText("Filters (2)").tagName).toBe("SUMMARY");
  expect(screen.getByRole("link", { name: "Reset", hidden: true })).toHaveAttribute("href", "/pieces");
  rerender(<NativeFilterBar disclosure="static" reset><input aria-label="Search" /></NativeFilterBar>);
  expect(screen.getAllByRole("textbox", { name: "Search" })).toHaveLength(1);
  expect(screen.getByRole("button", { name: "Reset" })).toHaveAttribute("type", "reset");
});

it("renders current links and sparse pagination without fake boundary buttons", () => {
  render(<>
    <NavigationGroup aria-label="Catalogue views">
      <NavigationItem href="/pieces" active renderLink={(link) => <a {...link} />}>All</NavigationItem>
    </NavigationGroup>
    <LinkPagination page={1} ellipses links={{
      next: { href: "/pieces?page=2" },
      pages: [{ href: "/pieces", page: 1 }, { href: "/pieces?page=20", page: 20 }],
    }} />
  </>);
  expect(screen.getByRole("link", { name: "All" })).toHaveAttribute("aria-current", "page");
  expect(screen.getByRole("link", { name: "Page 1" })).toHaveAttribute("aria-current", "page");
  expect(screen.getByRole("link", { name: "Next" })).toHaveAttribute("rel", "next");
  expect(screen.queryByText("Prev")).toBeNull();
  expect(screen.getByText("…")).toHaveAttribute("aria-hidden", "true");
});
