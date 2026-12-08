import { defineMain } from "@storybook/react-vite/node";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import remarkGfm from "remark-gfm";

const storybookConfigFile = fileURLToPath(import.meta.url);
const storybookConfigDir = dirname(storybookConfigFile);

/**
 * The version of the last commit. `pnpm run version` adds the next version to
 * changelog.json, which the changelog then shows as unreleased.
 */
function releasedVersion() {
  const packageJson = "packages/css/package.json";
  const repoRoot = resolve(storybookConfigDir, "../../..");
  const args = ["show", `HEAD:${packageJson}`];
  const options = { cwd: repoRoot, stdio: "pipe" } as const;
  let json: string;
  try {
    json = execFileSync("git", args, options).toString(); // NOSONAR
  } catch {
    // The Docker build has no git history. The dev deploy keeps package.json
    // at the released version.
    json = readFileSync(resolve(repoRoot, packageJson), "utf8");
  }
  return (JSON.parse(json) as { version: string }).version;
}

export default defineMain({
  framework: {
    name: "@storybook/react-vite",
    options: {
      strictMode: true,
    },
  },
  stories: [
    "../stories/**/*.mdx",
    "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../../../packages/react/src/components/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "../../../packages/react/src/components/**/*.mdx",
  ],
  staticDirs: ["../stories/assets"],
  addons: [
    {
      name: "@storybook/addon-docs",
      options: {
        // Upstream designsystemet.no MDX uses GitHub-flavoured tables.
        mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } },
      },
    },
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
    "@chromatic-com/storybook",
  ],
  core: {
    disableTelemetry: true,
  },
  // The manager theme reads its colors from the Gnist tokens (see theme.ts).
  // The CSS sits in an inert <template> so it doesn't style the manager.
  // Read the generated source, not the package export, so it doesn't depend
  // on the CSS build that `pnpm dev` runs in parallel.
  managerHead: (head) => `${head}
<template id="gnist-theme-tokens"><style>${readFileSync(
    resolve(
      storybookConfigDir,
      "../../../packages/css/theme/arbeidstilsynet.css",
    ),
    "utf8",
  )}</style></template>`,
  tags: (tagOptions, options) => ({
    ...tagOptions,
    // Combined snapshot stories are for Chromatic, not for readers: visible
    // in development, hidden from the published sidebar.
    chromatic: {
      hideFromAutodocs: true,
      hideFromSidebar: options.configType === "PRODUCTION",
      ...tagOptions?.chromatic,
    },
  }),
  typescript: {
    check: true,
  },
  async viteFinal(viteConfig) {
    viteConfig.define = {
      ...viteConfig.define,
      "import.meta.env.STORYBOOK_RELEASED_VERSION":
        JSON.stringify(releasedVersion()),
    };

    // Alias @arbeidstilsynet/design-react to its source for HMR.
    viteConfig.resolve = viteConfig.resolve || {};
    viteConfig.resolve.alias = {
      // oxlint-disable-next-line typescript/no-misused-spread
      ...viteConfig.resolve.alias,
      "@arbeidstilsynet/design-react": resolve(
        storybookConfigDir,
        "../../../packages/react/src/index.ts",
      ),
    };

    return viteConfig;
  },
  storySorts: [
    (a, b) => {
      const rootOrder = [
        "Overview",
        "Usage",
        "Colors",
        "Icons",
        "Composition",
        "Overrides",
        "Showcase",
        "Changelog",
        "Arbeidstilsynet",
        "designsystemet.no",
        "designsystemet.no utilities",
      ];
      const docsOrder = ["Overview", "Code", "Accessibility"];

      if (a.title === b.title) {
        const rankA =
          a.type === "docs" && docsOrder.includes(a.name)
            ? docsOrder.indexOf(a.name)
            : docsOrder.length;
        const rankB =
          b.type === "docs" && docsOrder.includes(b.name)
            ? docsOrder.indexOf(b.name)
            : docsOrder.length;
        return rankA - rankB;
      }

      const partsA = a.title.split("/").map((part) => part.trim());
      const partsB = b.title.split("/").map((part) => part.trim());
      for (
        let depth = 0;
        depth < Math.max(partsA.length, partsB.length);
        depth++
      ) {
        const nameA = partsA[depth];
        const nameB = partsB[depth];
        if (nameA === undefined) return -1;
        if (nameB === undefined) return 1;
        if (nameA === nameB) continue;
        if (depth === 0) {
          const indexA = rootOrder.indexOf(nameA);
          const indexB = rootOrder.indexOf(nameB);
          if (indexA !== -1 || indexB !== -1) {
            return (
              (indexA === -1 ? rootOrder.length : indexA) -
              (indexB === -1 ? rootOrder.length : indexB)
            );
          }
        }
        return nameA.localeCompare(nameB, undefined, {
          numeric: true,
          sensitivity: "accent",
        });
      }
      return 0;
    },
  ],
});
