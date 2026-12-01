import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Figure, FigureCaption } from "./figure";
import { KeyValueItem, KeyValueList } from "./key-value-list";
import { Section } from "./section";
import { TextLink } from "./text-link";

it("preserves editorial semantics and forwards link attributes through composition", () => {
  render(
    <Section aria-label="Workshop notes">
      <Figure><FigureCaption>Original fabric</FigureCaption></Figure>
      <TextLink href="/pieces" target="_blank" rel="noopener" renderLink={(props) => <a {...props} />}>
        Browse pieces
      </TextLink>
    </Section>,
  );
  expect(screen.getByRole("region", { name: "Workshop notes" }).tagName).toBe("SECTION");
  expect(screen.getByRole("figure")).toContainElement(screen.getByText("Original fabric"));
  const link = screen.getByRole("link", { name: "Browse pieces" });
  expect(link).toHaveAttribute("href", "/pieces");
  expect(link).toHaveAttribute("rel", "noopener");
});

it("preserves description-list semantics in compact summaries", () => {
  const { container } = render(
    <KeyValueList layout="aligned" density="compact" valueAlign="end">
      <KeyValueItem label="Total" value="€240" emphasis />
    </KeyValueList>,
  );
  expect(container.querySelector("dl")).toHaveAttribute("data-density", "compact");
  expect(container.querySelector("dl > div > dt")).toHaveTextContent("Total");
  expect(container.querySelector("dl > div > dd")).toHaveTextContent("€240");
});
