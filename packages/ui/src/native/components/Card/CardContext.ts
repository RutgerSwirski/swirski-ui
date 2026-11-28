import { createContext, useContext } from "react";

export type NativeCardResolvedTextTone = "default" | "inverted";

const NativeCardContext = /* @__PURE__ */ createContext<{
  textTone: NativeCardResolvedTextTone;
  textColor?: string;
  accented?: boolean;
}>({
  textTone: "default",
});

export const NativeCardProvider = NativeCardContext.Provider;

export function useNativeCardText() {
  return useContext(NativeCardContext);
}
