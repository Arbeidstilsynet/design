import { defineConfig } from "vitest/config";
import { browserProject, colorSchemes } from "./vitest.browser.ts";

const browserProjects = colorSchemes.map((colorScheme) =>
  browserProject({
    name: `storybook-${colorScheme}`,
    colorScheme,
    exclude: [
      "./stories/digdir/**",
      // a11y errors in digdir-overrides should be fixed later and this exclude removed
      "./stories/digdir-overrides/**",
      "./stories/Showcase/**",
    ],
  }),
);

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  test: {
    projects: browserProjects,
  },
});
