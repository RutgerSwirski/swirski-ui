# Notifications

Install with `pnpm add @swirski/ui` and import `@swirski/ui/styles.css`. The `toast` registry item also includes the provider, viewport, lifecycle, and necessary shared dependencies.

Place one `ToastViewport` under each `ToastProvider`. Keep it inside the theme provider whose tokens you want to use.

```tsx
"use client";

import { Button, ToastProvider, ToastViewport, useToastActions } from "@swirski/ui";

function SaveSettings() {
  const toast = useToastActions();
  return <Button onClick={() => toast.success("Settings saved")}>Save settings</Button>;
}

export function Settings() {
  return <ToastProvider duration={5000} maxVisible={3}>
    <SaveSettings />
    <ToastViewport position="bottom-right" gap={12} />
  </ToastProvider>;
}
```

`useToast()` also exposes the current `toasts` array, including queued items. Use `useToastActions()` in triggers that only need stable methods. Providers are independent.

## Status, duration and queue

Use `success`, `error`, `warning`, `info`, `loading`, or `neutral` with a string or an object containing a title, description, duration, and optional action. These methods return an ID. Use `content` for custom JSX and supply a plain-text `announcement` when visual content needs a separate spoken summary.

```tsx
const id = toast.loading("Uploading image");
toast.update(id, { title: "Image uploaded", type: "success", duration: 4000 });
toast.info({ title: "Draft saved", duration: 0 });
toast.removeToast(id);
toast.dismissAll();
```

Untyped legacy `addToast({ title, description, tone })` remains persistent unless given a duration. Managed semantic toasts default to 5 seconds. Loading and action toasts persist by default. Use `duration: 0` or `Infinity` to persist any toast. An explicit duplicate ID replaces the notification in the same queue slot. An update resets its lifetime while retaining active pause reasons.

The provider admits queued items in first-in, first-out order, including errors. `order="newest-first"` reverses only the visible order. If all visible slots are persistent, queued items stay pending until a slot opens. Errors never evict a visible item and are announced when promoted. For failures that require immediate attention, show feedback in the active form or dialog. Queued notifications start timing after promotion. Hover, focus within the toast, and a hidden viewport document pause the timer. It resumes only after all pause reasons end.

The viewport supports top and bottom positions with left, center, and right alignment. It uses safe-area insets and fits narrow screens. Notifications sit below modal overlays. The modal owns focus, and its inert background prevents interaction with existing viewport controls. Timers continue while a modal is open.

## Application workflows

```tsx
try {
  const piece = await toast.promise(publishPiece(), {
    loading: "Publishing piece",
    success: (result) => `Published ${result.title}`,
    error: "Could not publish the piece. Try again.",
  });
  navigateToPiece(piece);
} catch (error) {
  reportError(error);
}

toast.success({
  title: "Project archived",
  action: { label: "Undo", onClick: restoreProject },
});

toast.error({
  title: "Form could not be submitted",
  description: "Review the highlighted fields and try again.",
});
```

`toast.promise` returns the operation's value or rejects with its error. Await or catch the returned promise. If a message formatter throws, the loading toast becomes a generic error. The returned promise rejects with the operation error if the operation failed, or with the formatter error if the operation succeeded. Settlement updates the original notification if it is still present. A dismissed or replaced notification stays dismissed or replaced. An action dismisses its toast after returning unless `dismiss: false` was supplied. Use ordinary field errors alongside a form summary.

## Themes and accessibility

Existing tones and variants are supported. Semantic types use the theme's success, warning, information, danger, and surface colors with compatible fallbacks. Supply explicit `tone` to override a type's color treatment. Custom themes can set the semantic color and its matching foreground.

Managed notifications use separate polite and assertive live regions. Error notifications are assertive. Routine messages and loading updates are polite. Notifications do not take focus when they appear. Dismissing from inside a notification returns focus to the previous connected, non-inert element when available. Actions and dismiss controls use native buttons and visible focus indicators. There are no mandatory animations.

Automated tests cover live-region content and keyboard behavior. Manually check repeated notifications and loading-to-result announcements with VoiceOver/Safari, NVDA/Firefox, and any screen-reader/browser combinations your app supports.
