import { render, screen } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Checkerboard } from "../checkerboard";
import { Halftone } from "../halftone";
import { Marquee } from "../marquee";
import { Shape } from "../shape";
import { Sticker } from "./Sticker";

describe("graphic primitives", () => {
  it("keeps patterns and unnamed shapes decorative", () => {
    const { container } = render(
      <div>
        <Halftone />
        <Checkerboard />
        <Shape type="star" />
      </div>,
    );
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(3);
    expect(
      container.querySelector('[data-swirski-component="halftone"]'),
    ).toHaveClass("pointer-events-none");
  });

  it("gives meaningful shapes an explicit accessible name without generated SVG ids", () => {
    const html = renderToStaticMarkup(
      <>
        <Shape type="sparkle" label="Limited edition" />
        <Shape type="sparkle" label="Second edition" />
      </>,
    );
    expect(html).not.toContain("id=");
    render(<Shape type="sparkle" label="Limited edition" />);
    expect(screen.getByRole("img", { name: "Limited edition" })).toBeVisible();
  });

  it("renders a single announced marquee message and a native pause control", () => {
    render(<Marquee>Made by hand</Marquee>);
    const messages = screen.getAllByText("Made by hand");
    expect(messages).toHaveLength(2);
    expect(
      messages.filter((node) => !node.closest('[aria-hidden="true"]')),
    ).toHaveLength(1);
    expect(
      screen.getByRole("checkbox", { name: /pause moving text/i }),
    ).toBeInTheDocument();
  });

  it("preserves sticker shape data and forwarded styles", () => {
    render(
      <Sticker shape="starburst" rotation={-12} style={{ marginTop: 2 }}>
        New
      </Sticker>,
    );
    const sticker = screen.getByText("New").parentElement;
    expect(sticker).toHaveAttribute("data-swirski-shape", "starburst");
    expect(sticker).toHaveStyle({ marginTop: "2px" });
  });

  it("renders interactive children in a single static group", () => {
    render(
      <Marquee>
        <a id="announcement" href="/edition">
          Read the edition
        </a>
      </Marquee>,
    );
    expect(
      screen.getAllByRole("link", { name: "Read the edition" }),
    ).toHaveLength(1);
    expect(screen.queryByRole("checkbox")).not.toBeInTheDocument();
  });
});
