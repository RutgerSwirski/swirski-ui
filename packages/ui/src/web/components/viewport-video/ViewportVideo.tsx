"use client";

import { VideoHTMLAttributes, forwardRef, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks";
import { cn, swirskiAttrs } from "../../system";

export type ViewportVideoProps = Omit<VideoHTMLAttributes<HTMLVideoElement>, "src"> & {
  src: string;
  rootMargin?: string;
  autoplay?: boolean;
  showControlsOnAutoplayFailure?: boolean;
};

export const ViewportVideo = /* @__PURE__ */ forwardRef<HTMLVideoElement, ViewportVideoProps>(function ViewportVideo(
  { autoplay = true, className, controls, muted = true, playsInline = true, preload = "none", rootMargin = "200px 0px", showControlsOnAutoplayFailure = true, src, ...props }, forwardedRef,
) {
  const localRef = useRef<HTMLVideoElement | null>(null);
  const [fallbackControls, setFallbackControls] = useState(false);
  const reduceMotion = useReducedMotion();
  const setRef = (node: HTMLVideoElement | null) => {
    localRef.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };
  useEffect(() => {
    const video = localRef.current;
    if (!video) return;
    const load = () => { if (video.getAttribute("src") !== src) { video.src = src; video.load(); } };
    const play = () => {
      load();
      if (!autoplay || reduceMotion) return;
      void video.play().catch(() => { if (showControlsOnAutoplayFailure) setFallbackControls(true); });
    };
    if (!("IntersectionObserver" in window)) { play(); return () => video.pause(); }
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting ? play() : video.pause(), { rootMargin });
    observer.observe(video);
    return () => { observer.disconnect(); video.pause(); };
  }, [autoplay, reduceMotion, rootMargin, showControlsOnAutoplayFailure, src]);
  return <video ref={setRef} className={cn("h-full w-full object-cover", className)} controls={controls || fallbackControls || reduceMotion || !autoplay} muted={muted} playsInline={playsInline} preload={preload} {...swirskiAttrs("viewport-video", { variant: autoplay ? "autoplay" : "manual" })} {...props} />;
});
