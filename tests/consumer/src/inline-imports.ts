// Query imports must fall through to Vite's declarations.
import buttonCss from "@arbeidstilsynet/design-css/digdir/button.css?inline";
import headerCss from "@arbeidstilsynet/design-css/header.css?inline";
import themeCss from "@arbeidstilsynet/design-css/theme.css?inline";

export const css: string[] = [buttonCss, headerCss, themeCss];
