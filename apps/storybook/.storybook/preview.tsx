import "@arbeidstilsynet/design-css";
import "@arbeidstilsynet/design-theme/arbeidstilsynet.css";
import addonA11y from "@storybook/addon-a11y";
import addonDocs from "@storybook/addon-docs";
import {
  Controls,
  Description,
  Primary,
  Stories,
  Subtitle,
  Title,
} from "@storybook/addon-docs/blocks";
import { definePreview } from "@storybook/react-vite";
import type { ViewportMap } from "storybook/viewport";
import "../utils/add-displaynames";
import { customStylesDecorator } from "../utils/customStylesDecorator";
import { chromaticModes } from "./modes";
import "./preview.css";
import { colorSchemeDecorator, syncStoredColorScheme } from "./colorScheme";
import { ThemedDocsContainer } from "./docsContainer";

syncStoredColorScheme();

const atViewPorts: ViewportMap = {
  atmobile: {
    name: "AT mobil 400px",
    styles: {
      height: "800px",
      width: `400px`,
    },
    type: "mobile",
  },
  attablet: {
    name: "AT tablet 1100px",
    styles: {
      height: "896px",
      width: `1100px`,
    },
    type: "tablet",
  },
  atdesktop: {
    name: "AT desktop 1600px",
    styles: {
      height: "1000px",
      width: `1600px`,
    },
    type: "desktop",
  },
  atbigscreen: {
    name: "AT bigscreen 3000px",
    styles: {
      height: "1000px",
      width: `3000px`,
    },
    type: "desktop",
  },
};

export default definePreview({
  addons: [addonA11y(), addonDocs()],
  globalTypes: {
    // No toolbar: the color scheme toolbar item is a manager addon that
    // avoids globals, since changing globals reloads docs pages. The global
    // is still used by Chromatic modes, tests and `?globals=colorScheme:dark`.
    colorScheme: {
      description: "Color scheme override for Chromatic modes and tests",
    },
  },
  parameters: {
    layout: "centered",
    controls: {
      sort: "requiredFirst",
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    viewport: {
      options: {
        ...atViewPorts,
      },
    },
    docs: {
      container: ThemedDocsContainer,
      codePanel: true,
      toc: {
        headingSelector: "h2, h3",
        ignoreSelector: ".docs-story *, .skip-toc, .sbdocs-subtitle",
      },
      // customize autodocs template to sort required props first in the props table
      page: () => (
        <>
          <Title />
          <Subtitle />
          <Description />
          <Primary />
          <Controls sort="requiredFirst" />
          <Stories />
        </>
      ),
    },
    a11y: {
      // vitest.upstream.config.ts runs upstream stories' plays without axe.
      test: import.meta.env.STORYBOOK_SKIP_A11Y === "true" ? "off" : "error",
    },
    chromatic: {
      // make snapshots opt-in per file/story
      disableSnapshot: true,
      modes: chromaticModes,
    },
  },
  decorators: [customStylesDecorator, colorSchemeDecorator],
  tags: ["autodocs"],
});
