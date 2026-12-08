# 0007 - Vi bruker ikke CSS modules for komponentstyling

## Status

- [x] Foreslått (dato: 2026-12-07)
- [x] Akseptert (dato: 2026-12-07)
- [ ] Avvist (dato: ÅÅÅÅ-MM-DD)
- [ ] Erstattet (dato: ÅÅÅÅ-MM-DD) _lenke til ADR som erstatter denne_

## Kontekst

CSS modules gir lokalt scopede klassenavn ved å hashe dem ved bygg, og er et
vanlig valg for React-komponenter. Gnist bygger derimot på Digdirs
komponenter ([ADR-0003](./adr-0003-digdir-komponenter.md)), og de styles
ikke med CSS modules:

- `@digdir/designsystemet-react` setter faste, globale klassenavn som
  `ds-button` og `ds-link`, og stylingen kommer fra den separate pakken
  `@digdir/designsystemet-css`.
- Våre komponenter består ofte av Digdir-komponenter, og må style dem innenfra.
  `header.css` treffer for eksempel `.ds-link` og `.ds-dropdown`.
- Overstyringer av Digdir-komponenter (se Overrides i Storybook) må også treffe
  de globale `ds-`-klassene.

## Beslutning

Komponentstyling skrives som vanlig, global CSS i `packages/css`, med
`at-`-prefiks på klassenavn. Egne komponenter importeres i CSS-laget
`at.components` i `index.css`. Fremtidige overstyringer av Digdir-komponenter
skal i laget `at.overrides`, importert før `at.components` (se Overrides i
Storybook). Dette følger samme modell som Digdir: én CSS-pakke som
konsumenten importerer én gang, ved siden av React-pakken.

CSS modules er greit for intern kode som ikke publiseres som styling, for
eksempel dokumentasjonskomponentene i `packages/react/src/docs-components` og
Storybook-sider.

## Konsekvenser

### Positive konsekvenser

- Vi kan style og overstyre Digdir-komponenter uten `:global(...)` overalt.
  Med CSS modules ville nesten alle selektorer trengt det, og da forsvinner
  gevinsten.
- Forutsigbar kaskade: rekkefølgen styres av CSS-lagene i `index.css`, ikke av
  hvilken rekkefølge bundleren til konsumenten laster JS-moduler i.
- React-pakken importerer ikke CSS, så konsumentens bundler trenger ikke
  støtte for CSS-importer fra `node_modules`.
- Stabile klassenavn (`at-header`) som konsumenter kan treffe ved behov.

### Negative konsekvenser

- Ingen automatisk scoping. Kollisjoner unngås ved at hver komponent har en
  rotklasse med `at-`-prefiks (`at-header`), og at resten av stylingen nøstes
  under den. Som hos Digdir er det bare rotelementet som får klassenavn.
  Underelementer treffes via struktur, element eller ARIA, og ellers med
  `data-<komponent>="<del>"` (som Digdirs `data-field="description"`).
- Konsumenten må importere CSS-pakken selv i tillegg til React-pakken.

## Alternativer vurdert

1. **CSS modules i `packages/react`.** Forkastet av grunnene over: selektorer
   mot Digdir-komponenter må være globale, og lagrekkefølgen blir avhengig av
   bundleren.
2. **CSS-in-JS.** Forkastet av samme grunner, i tillegg til runtime-kostnad og
   dårlig støtte for React Server Components.

## Deltakere

Forfatter: Grunde Thorheim

## Relaterte dokumenter

- [issue #1360](https://github.com/Arbeidstilsynet/design/issues/1360)
- Bare klassenavn på rotelementet: [#1356](https://github.com/Arbeidstilsynet/design/issues/1356),
  [#1357](https://github.com/Arbeidstilsynet/design/issues/1357),
  [#1556](https://github.com/Arbeidstilsynet/design/issues/1556)
- [ADR-0003 - Bruk av Digdirs komponenter](./adr-0003-digdir-komponenter.md)
- [packages/css/src/index.css](../../packages/css/src/index.css)
