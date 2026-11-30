import { act, cleanup, render } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { ViewportVideo } from "./ViewportVideo";

let enter: (intersecting: boolean) => void;
const disconnect = vi.fn();
const play = vi.fn();
const pause = vi.fn();

beforeEach(() => {
  vi.resetAllMocks();
  play.mockResolvedValue(undefined);
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(play);
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(pause);
  vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => undefined);
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: IntersectionObserverCallback) {
      enter = (isIntersecting) => callback([{ isIntersecting } as IntersectionObserverEntry], this as unknown as IntersectionObserver);
    }
    observe() {}
    disconnect = disconnect;
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it("defers the source until entry and pauses on exit", () => {
  const { container } = render(<ViewportVideo src="/first.mp4" />);
  const video = container.querySelector("video")!;
  expect(video).not.toHaveAttribute("src");
  expect(play).not.toHaveBeenCalled();
  act(() => enter(true));
  expect(video).toHaveAttribute("src", "/first.mp4");
  expect(video).toHaveAttribute("controls");
  expect(play).toHaveBeenCalledOnce();
  act(() => enter(false));
  expect(pause).toHaveBeenCalledOnce();
});

it("offers manual playback without attempting autoplay under reduced motion", () => {
  vi.stubGlobal("matchMedia", vi.fn((query: string) => ({
    matches: query === "(prefers-reduced-motion: reduce)",
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  })));
  const { container } = render(<ViewportVideo src="/first.mp4" />);
  act(() => enter(true));
  expect(container.querySelector("video")).toHaveAttribute("controls");
  expect(play).not.toHaveBeenCalled();
});

it("offers controls after rejection and clears the stale source on replacement", async () => {
  play.mockRejectedValueOnce(new Error("Autoplay blocked"));
  const { container, rerender } = render(<ViewportVideo src="/first.mp4" />);
  const video = container.querySelector("video")!;
  await act(async () => enter(true));
  expect(video).toHaveAttribute("controls");
  const oldObserver = enter;
  rerender(<ViewportVideo src="/second.mp4" />);
  expect(disconnect).toHaveBeenCalledOnce();
  expect(video).not.toHaveAttribute("src");
  expect(video).toHaveAttribute("controls");
  act(() => oldObserver(true));
  expect(video).not.toHaveAttribute("src");
  act(() => enter(true));
  expect(video).toHaveAttribute("src", "/second.mp4");
});

it("ignores a delayed playback rejection from the previous source", async () => {
  let reject!: (reason: Error) => void;
  play.mockImplementationOnce(() => new Promise((_, fail) => { reject = fail; }));
  const { container, rerender } = render(<ViewportVideo src="/first.mp4" showControlsOnAutoplayFailure={false} />);
  act(() => enter(true));
  rerender(<ViewportVideo src="/second.mp4" showControlsOnAutoplayFailure={false} />);
  await act(async () => reject(new Error("Stale playback")));
  expect(container.querySelector("video")).toHaveAttribute("controls");
});

it("resumes an intersection pause but preserves an intentional pause", () => {
  const { container } = render(<ViewportVideo src="/first.mp4" controls={false} loop />);
  const video = container.querySelector("video")!;
  const paused = vi.spyOn(video, "paused", "get").mockReturnValue(false);
  act(() => enter(true));
  expect(video.controls).toBe(true);
  act(() => enter(false));
  act(() => enter(true));
  expect(play).toHaveBeenCalledTimes(2);
  paused.mockReturnValue(true);
  act(() => video.dispatchEvent(new Event("pause")));
  act(() => enter(false));
  act(() => enter(true));
  expect(play).toHaveBeenCalledTimes(2);
});
