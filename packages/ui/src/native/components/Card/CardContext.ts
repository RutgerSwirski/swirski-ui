import { createContext, useContext } from "react";

export type NativeCardResolvedTextTone = "default" | "inverted";

const NativeCardContext = createContext<{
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
