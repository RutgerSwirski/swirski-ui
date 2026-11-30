"use client";

import { VideoHTMLAttributes, forwardRef, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "../../hooks";
import { cn, composeRefs, swirskiAttrs } from "../../system";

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
  useEffect(() => {
    const video = localRef.current;
    if (!video) return;
    let current = true;
    let visible = false;
    let resume = autoplay && !reduceMotion;
    if (video.hasAttribute("src") && video.getAttribute("src") !== src) {
      setRejected(false);
      video.removeAttribute("src");
      video.load();
    }
    const play = () => {
      visible = true;
      if (video.getAttribute("src") !== src) video.src = src;
      if (!resume) return;
      void video.play().catch(() => {
        if (current && visible) {
          resume = false;
          setRejected(true);
        }
      });
    };
    const onPlay = () => { if (visible) resume = true; };
    const onPause = () => { if (visible && video.paused) resume = false; };
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    const observer = typeof IntersectionObserver === "undefined" ? undefined : new IntersectionObserver(([entry]) => {
      if (!current || !entry) return;
      if (entry.isIntersecting) play();
      else {
        // Check the live media state in case the native pause event is queued.
        if (visible) resume = !video.paused;
        visible = false;
        video.pause();
      }
    }, { rootMargin });
    if (observer) observer.observe(video);
    else play();
    return () => {
      current = false;
      observer?.disconnect();
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
      video.pause();
    };
  }, [autoplay, reduceMotion, rootMargin, src]);
  return <video ref={composeRefs(localRef, forwardedRef)} className={cn("h-full w-full object-cover", className)} controls={controls || !rejected || showControlsOnAutoplayFailure || reduceMotion || !autoplay} muted={muted} playsInline={playsInline} preload={preload} {...swirskiAttrs("viewport-video", { variant: autoplay ? "autoplay" : "manual" })} {...props} autoPlay={false} />;
});
