// Importing the theme narrows `Color` to the theme's colors.
import "@arbeidstilsynet/design-css/theme.css";
import type { Color, SeverityColors } from "@arbeidstilsynet/design-react";

export const themeColor: Color = "korall";
export const severityColor: SeverityColors = "warning";

// @ts-expect-error -- `brand1` is in Designsystemet's default theme, not ours
export const otherThemeColor: Color = "brand1";
