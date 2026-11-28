"use client";

import { createContext } from "react";
import type { CardSize } from "./Card";

export const CardSizeContext = /* @__PURE__ */ createContext<CardSize | undefined>(undefined);
