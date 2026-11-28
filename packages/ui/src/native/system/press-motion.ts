import { useEffect, useState, useSyncExternalStore } from "react";
import { AccessibilityInfo, Animated } from "react-native";

type PressSpring = Pick<Animated.SpringAnimationConfig, "damping" | "mass" | "stiffness">;

const listeners = new Set<() => void>();
let systemReduced = true;
let release: (() => void) | undefined;

function startPreferenceSubscription() {
  let active = true;
  let receivedChange = false;
  const update = (reduced: boolean) => {
    if (!active || reduced === systemReduced) return;
    systemReduced = reduced;
    listeners.forEach((notify) => notify());
  };
  const subscription = AccessibilityInfo.addEventListener?.("reduceMotionChanged", (reduced) => {
    receivedChange = true;
    update(reduced);
  });
  void AccessibilityInfo.isReduceMotionEnabled?.().then(
    (reduced) => { if (!receivedChange) update(reduced); },
    () => {}, // Keep static feedback if the preference could not be read.
  );
  return () => {
    active = false;
    subscription?.remove();
    systemReduced = true;
  };
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) release = startPreferenceSubscription();
  return () => {
    listeners.delete(listener);
    if (!listeners.size) {
      release?.();
      release = undefined;
    }
  };
}

const getSnapshot = () => systemReduced;
const getServerSnapshot = () => true;

export function usePressMotion(enabled: boolean, spring: PressSpring, reduceMotion = false) {
  const [progress] = useState(() => new Animated.Value(0));
  const prefersReduced = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const reduced = prefersReduced || reduceMotion;
  const shouldAnimate = enabled && !reduced;

  useEffect(() => {
    if (!shouldAnimate) progress.setValue(0);
    return () => progress.stopAnimation();
  }, [progress, shouldAnimate]);

  const animate = (toValue: number) => {
    if (shouldAnimate && !systemReduced) {
      Animated.spring(progress, { ...spring, toValue, useNativeDriver: true }).start();
    }
  };

  return { progress, animate, reduced };
}
