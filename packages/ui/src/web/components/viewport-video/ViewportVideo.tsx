"use client";

import { VideoHTMLAttributes, forwardRef, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks";
import { cn, swirskiAttrs } from "../../system";

export type ViewportVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src" | "autoPlay"> & {
  src: string;
  rootMargin?: string;
  autoplay?: boolean;
  showControlsOnAutoplayFailure?: boolean;
};

export const ViewportVideo = /* @__PURE__ */ forwardRef<HTMLVideoElement, ViewportVideoProps>(function ViewportVideo(
  { autoplay = true, className, controls, muted = true, playsInline = true, preload = "none", rootMargin = "200px 0px", showControlsOnAutoplayFailure = true, src, ...props }, forwardedRef,
) {
  const localRef = useRef<HTMLVideoElement | null>(null);
  const [rejected, setRejected] = useState(false);
  const reduceMotion = useReducedMotion();
  useEffect(() => setRejected(false), [src]);
  const setRef = (node: HTMLVideoElement | null) => {
    localRef.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };
  useEffect(() => {
    const video = localRef.current;
    if (!video) return;
    let current = true;
    let visible = true;
    if (video.hasAttribute("src") && video.getAttribute("src") !== src) {
      video.removeAttribute("src");
      video.load();
    }
    const play = () => {
      if (video.getAttribute("src") !== src) video.src = src;
      if (!autoplay || reduceMotion) return;
      void video.play().catch(() => {
        if (current && visible) setRejected(true);
      });
    };
    const observer = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver(([entry]) => {
      if (!current || !entry) return;
      visible = entry.isIntersecting;
      if (visible) play();
      else video.pause();
    }, { rootMargin });
    if (observer) observer.observe(video);
    else play();
    return () => { current = false; observer?.disconnect(); video.pause(); };
  }, [autoplay, reduceMotion, rootMargin, src]);
  return <video ref={setRef} className={cn("h-full w-full object-cover", className)} controls={controls || (showControlsOnAutoplayFailure && rejected) || reduceMotion || !autoplay} muted={muted} playsInline={playsInline} preload={preload} {...swirskiAttrs("viewport-video", { variant: autoplay ? "autoplay" : "manual" })} {...props} autoPlay={false} />;
});
