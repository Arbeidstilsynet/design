// Typechecked by `pnpm typecheck`. Importing the theme like a consumer narrows
// `Color` from the fallback `string` to the theme's colors.
import "@arbeidstilsynet/design-css/theme.css";
import type { Color } from "@digdir/designsystemet-types";

export const themeColor: Color = "korall";

// @ts-expect-error -- `brand1` is in Designsystemet's default theme, not ours
export const otherThemeColor: Color = "brand1";
