import { cursorVariableNames } from "./cursor-selectors";
import type { getCursorStyle } from "./cursor-style";

type CursorStyle = ReturnType<typeof getCursorStyle>;
type Cursor = { id: string; style: CursorStyle };
type BodyCursor = {
  originalId: string | null;
  originals: Array<[string, string]>;
  providers: Set<Cursor>;
};

const bodies = new WeakMap<HTMLElement, BodyCursor>();

export function registerBodyCursor(body: HTMLElement, cursor: Cursor) {
  let state = bodies.get(body);
  if (!state) {
    state = {
      originalId: body.getAttribute("data-swirski-cursor"),
      originals: cursorVariableNames.map((name) => [
        body.style.getPropertyValue(name), body.style.getPropertyPriority(name),
      ]),
      providers: new Set(),
    };
    bodies.set(body, state);
  }
  const { originalId, originals, providers } = state;
  const apply = () => {
    const ordered = [...providers];
    const active = ordered[ordered.length - 1];
    const id = active?.id ?? originalId;
    if (id === null) body.removeAttribute("data-swirski-cursor");
    else body.setAttribute("data-swirski-cursor", id);
    cursorVariableNames.forEach((name, index) => {
      const override = active?.style[name];
      const [value, priority] = originals[index];
      if (typeof override === "string") body.style.setProperty(name, override);
      else if (value) body.style.setProperty(name, value, priority);
      else body.style.removeProperty(name);
    });
  };
  providers.add(cursor);
  apply();
  return {
    apply,
    release: () => {
      providers.delete(cursor);
      apply();
      if (!providers.size) bodies.delete(body);
    },
  };
}
