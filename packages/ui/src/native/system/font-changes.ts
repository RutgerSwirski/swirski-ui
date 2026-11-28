const listeners = new Set<() => void>();
let revision = 0;

export function subscribeToNativeFonts(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function nativeFontRevision() {
  return revision;
}

export function notifyNativeFontChange() {
  revision++;
  listeners.forEach((listener) => listener());
}
