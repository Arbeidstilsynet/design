import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";
import path from "node:path";
import type { TestProjectConfiguration } from "vitest/config";

export const colorSchemes = ["light", "dark"] as const;

export function browserProject({
  name,
  colorScheme,
  skipA11y = false,
  exclude = [],
}: {
  name: string;
  colorScheme: (typeof colorSchemes)[number];
  skipA11y?: boolean;
  exclude?: string[];
}): TestProjectConfiguration {
  return {
    extends: true,
    // Use define for compile-time replacement — guaranteed to work in browser mode
    define: {
      "import.meta.env.STORYBOOK_SKIP_A11Y": JSON.stringify(String(skipA11y)),
    },
    plugins: [
      // The plugin will run tests for the stories defined in your Storybook config
      // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
      storybookTest({
        configDir: path.join(import.meta.dirname, ".storybook"),
        initialGlobals: { colorScheme },
      }),
    ],
    test: {
      name,
      browser: {
        enabled: true,
        headless: true,
        provider: playwright(),
        viewport: {
          width: 1600,
          height: 1000,
        },
        instances: [
          {
            browser: "chromium",
          },
        ],
      },
      exclude: ["./utils/**", ...exclude],
    },
  };
}
