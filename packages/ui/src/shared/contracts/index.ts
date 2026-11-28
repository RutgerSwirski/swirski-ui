export * from "./button";

/** Assign the DevTools name inside a tree-shakeable component initializer. */
export function namedComponent<Component extends { displayName?: string }>(
  displayName: string,
  create: () => Component,
): Component {
  const component = create();
  component.displayName = displayName;
  return component;
}
