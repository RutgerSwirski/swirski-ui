"use client";

import type { PlaygroundDefinition } from "../types";
import { stackPlayground } from "./stack/playground";
import { inlinePlayground } from "./inline/playground";
import { flexPlayground } from "./flex/playground";
import { boxPlayground } from "./box/playground";
import { spacerPlayground } from "./spacer/playground";
import { aspectRatioPlayground } from "./aspect-ratio/playground";
import { iconButtonPlayground } from "./icon-button/playground";
import { emptyStatePlayground } from "./empty-state/playground";
import { badgePlayground } from "./badge/playground";
import { alertPlayground } from "./alert/playground";
import { buttonPlayground } from "./button/playground";
import { cardPlayground } from "./card/playground";
import { fieldPlayground } from "./field/playground";
import { selectPlayground } from "./select/playground";
import { checkboxPlayground } from "./checkbox/playground";
import { switchPlayground } from "./switch/playground";
import { accordionPlayground } from "./accordion/playground";
import { titlePlayground } from "./title/playground";
import { textPlayground } from "./text/playground";
import { dotGridPlayground } from "./dot-grid/playground";
import { lineGridPlayground } from "./line-grid/playground";
import { diagonalLinesPlayground } from "./diagonal-lines/playground";
import { cursorPlayground } from "./cursor/playground";
import { swirskiProviderPlayground } from "./swirski-provider/playground";
import { themeTogglePlayground } from "./theme-toggle/playground";
import { dialogPlayground } from "./dialog/playground";
import { popoverPlayground } from "./popover/playground";
import { dropdownMenuPlayground } from "./dropdown-menu/playground";
import { tooltipPlayground } from "./tooltip/playground";
import { tabsPlayground } from "./tabs/playground";
import { tablePlayground } from "./table/playground";
import { appShellPlayground } from "./app-shell/playground";
import { gridPlayground } from "./grid/playground";
import { toastPlayground } from "./toast/playground";
import { progressPlayground } from "./progress/playground";
import { loaderPlayground } from "./loader/playground";
import { skeletonPlayground } from "./skeleton/playground";
import { radioGroupPlayground } from "./radio-group/playground";
import { sliderPlayground } from "./slider/playground";
import { avatarPlayground } from "./avatar/playground";
import { navbarPlayground } from "./navbar/playground";
import { breadcrumbPlayground } from "./breadcrumb/playground";
import { paginationPlayground } from "./pagination/playground";
import { navigationGroupPlayground } from "./navigation-group/playground";
import { separatorPlayground } from "./separator/playground";
import { drawerPlayground } from "./drawer/playground";
import { containerPlayground } from "./container/playground";
import { sectionLabelPlayground } from "./section-label/playground";
import { imageFramePlayground } from "./image-frame/playground";
import { typographyPlayground } from "./typography/playground";
import { keyValueListPlayground } from "./key-value-list/playground";
import { tagPickerPlayground } from "./tag-picker/playground";
import { mediaUploadFieldPlayground } from "./media-upload-field/playground";
import { imageGalleryPlayground } from "./image-gallery/playground";
import { viewportVideoPlayground } from "./viewport-video/playground";
import { filterBarPlayground } from "./filter-bar/playground";
import { stickerPlayground } from "./sticker/playground";
import { marqueePlayground } from "./marquee/playground";
import { halftonePlayground } from "./halftone/playground";
import { checkerboardPlayground } from "./checkerboard/playground";
import { shapePlayground } from "./shape/playground";
import { highlightTextPlayground } from "./highlight-text/playground";

export type {
  PlaygroundControl,
  PlaygroundDefinition,
  PlaygroundValue,
  PlaygroundValues,
} from "../types";

export const playgroundDefinitions: Record<string, PlaygroundDefinition> = {
  "navigation-group": navigationGroupPlayground,
  "stack": stackPlayground,
  "inline": inlinePlayground,
  "flex": flexPlayground,
  "box": boxPlayground,
  "spacer": spacerPlayground,
  "aspect-ratio": aspectRatioPlayground,
  "icon-button": iconButtonPlayground,
  "empty-state": emptyStatePlayground,
  badge: badgePlayground,
  alert: alertPlayground,
  button: buttonPlayground,
  card: cardPlayground,
  field: fieldPlayground,
  select: selectPlayground,
  checkbox: checkboxPlayground,
  switch: switchPlayground,
  accordion: accordionPlayground,
  title: titlePlayground,
  text: textPlayground,
  "dot-grid": dotGridPlayground,
  "line-grid": lineGridPlayground,
  "diagonal-lines": diagonalLinesPlayground,
  cursor: cursorPlayground,
  "swirski-provider": swirskiProviderPlayground,
  "theme-toggle": themeTogglePlayground,
  dialog: dialogPlayground,
  popover: popoverPlayground,
  "dropdown-menu": dropdownMenuPlayground,
  tooltip: tooltipPlayground,
  tabs: tabsPlayground,
  table: tablePlayground,
  "app-shell": appShellPlayground,
  grid: gridPlayground,
  toast: toastPlayground,
  progress: progressPlayground,
  loader: loaderPlayground,
  "text-link": textLinkPlayground,
  "section": sectionPlayground,
  "figure": figurePlayground,
  "combobox": comboboxPlayground,
  "multi-select": multiSelectPlayground,
  "number-input": numberInputPlayground,
  skeleton: skeletonPlayground,
  "radio-group": radioGroupPlayground,
  slider: sliderPlayground,
  avatar: avatarPlayground,
  navbar: navbarPlayground,
  breadcrumb: breadcrumbPlayground,
  pagination: paginationPlayground,
  separator: separatorPlayground,
  drawer: drawerPlayground,
  "container": containerPlayground,
  "section-label": sectionLabelPlayground,
  "image-frame": imageFramePlayground,
  "typography": typographyPlayground,
  "key-value-list": keyValueListPlayground,
  "tag-picker": tagPickerPlayground,
  "media-upload-field": mediaUploadFieldPlayground,
  "image-gallery": imageGalleryPlayground,
  "viewport-video": viewportVideoPlayground,
  "filter-bar": filterBarPlayground,
  sticker: stickerPlayground,
  marquee: marqueePlayground,
  halftone: halftonePlayground,
  checkerboard: checkerboardPlayground,
  shape: shapePlayground,
  "highlight-text": highlightTextPlayground,
};
import { textLinkPlayground } from "./text-link/playground";
import { sectionPlayground } from "./section/playground";
import { figurePlayground } from "./figure/playground";
import { comboboxPlayground } from "./combobox/playground";
import { multiSelectPlayground } from "./multi-select/playground";
import { numberInputPlayground } from "./number-input/playground";
