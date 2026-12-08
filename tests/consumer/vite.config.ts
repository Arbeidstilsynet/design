import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rolldownOptions: {
      // Dependencies mark client components with "use client", which only
      // matters for React Server Components.
      onwarn(warning, defaultHandler) {
        if (warning.code === "MODULE_LEVEL_DIRECTIVE") return;
        defaultHandler(warning);
      },
    },
  },
});
