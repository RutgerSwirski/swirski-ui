import {
  Card,
  CardContent,
  CardTitle,
  Text,
} from "@swirski/ui";
import type { HookDoc } from "../../types";

export const useLocalStorageHookDoc: HookDoc = {
  slug: "use-local-storage",
  title: "useLocalStorage",
  description: "Persists React state and synchronizes a key across hooks and tabs.",
  category: "Hooks",
  importCode: `import { useLocalStorage } from "@swirski/ui";`,
  usageCode: `const [cursor, setCursor, clearCursor] = useLocalStorage(
  "docs-display-preference",
  "default",
);`,
  preview: (
    <Card interactive={false} className="max-w-md bg-[#FFD400]">
      <CardContent>
        <CardTitle>Persistent settings</CardTitle>
        <Text className="mt-3" weight="bold">
          Good for cursor choice, theme choice and docs preferences.
        </Text>
      </CardContent>
    </Card>
  ),
  props: [
    {
      name: "key",
      type: "string",
      required: true,
      description: "localStorage key.",
    },
    {
      name: "defaultValue",
      type: "T",
      required: true,
      description: "Fallback value.",
    },
    {
      name: "options.serialize",
      type: "(value: T) => string",
      description: "Custom serializer.",
    },
    {
      name: "options.deserialize",
      type: "(value: string) => T",
      description: "Custom parser.",
    },
  ],
  returns: [
    {
      name: "value",
      type: "T",
      description:
        "Uses defaultValue during SSR and hydration, then reads the current key.",
    },
    {
      name: "setValue",
      type: "Dispatch<SetStateAction<T>>",
      description: "Updates local state immediately and shares serialized values with other hooks on the same key.",
    },
    {
      name: "removeValue",
      type: "() => void",
      description:
        "Clears the key and restores each consumer’s default. Storage restrictions do not throw.",
    },
  ],
};
