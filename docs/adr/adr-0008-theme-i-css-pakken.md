# 0008 - Theme i CSS-pakken

## Status

- [x] Foreslått (dato: 2026-12-08)
- [x] Akseptert (dato: 2026-12-08)
- [ ] Avvist (dato: ÅÅÅÅ-MM-DD)
- [ ] Erstattet (dato: ÅÅÅÅ-MM-DD) _lenke til ADR som erstatter denne_

## Kontekst

[ADR-0001](./adr-0001-repo-init.md) delte designsystemet i tre publiserte
pakker: `@arbeidstilsynet/design-react`, `@arbeidstilsynet/design-css` og
`@arbeidstilsynet/design-theme`. Theme-pakken inneholdt bare
`arbeidstilsynet.css` med verdier for designtokens, generert fra Figma med
Digdirs CLI. Oppdelingen fulgte Digdir, men Digdir flyttet theme inn i
CSS-pakken i [v1.9.0](https://designsystemet.no/no/components/changelog#190).

Theme ble versjonert uavhengig av React- og CSS-pakkene, som er låst sammen
med `fixed` i `.changeset/config.json` ([ADR-0002](./adr-0002-pakkeversjonering.md)).
Det gjorde det uklart for konsumenter hvilke versjoner som passer sammen.

I tillegg nådde aldri typedeklarasjonene fra CLI-en konsumentene. Pakken pekte
`types` til en tom fil, så `data-color` fikk aldri temaets farger
([#985](https://github.com/Arbeidstilsynet/design/issues/985)).

## Beslutning

Theme flyttes inn i `@arbeidstilsynet/design-css`, og
`@arbeidstilsynet/design-theme` avvikles og markeres som deprecated i npm.

- Digdirs CLI genererer CSS og typedeklarasjoner til `packages/css/theme/`,
  konfigurert med `output` i `designsystemet.config.json`. CSS-pakken bygger
  temaet til `dist/theme/`, som resten av pakken.
- Eksportene følger Digdirs CSS-pakke: `./theme`, `./theme.css` og
  `./theme/*`. Vi anbefaler `@arbeidstilsynet/design-css/theme.css`. Som hos
  Digdir inkluderer ikke `@arbeidstilsynet/design-css` temaet, så CSS-en vår kan
  brukes med et annet tema.
- Temaeksportene peker `types` til den genererte `theme/types.d.ts`, som
  utvider `Color` i `@digdir/designsystemet-types` med temaets farger. Til
  forskjell fra Digdir gjelder det også `./theme.css` og `./theme/*`, ikke bare
  `./theme`.
- Endringer i temaet dokumenteres som changesets for CSS-pakken med
  `**Theme**:` foran beskrivelsen.
- Historisk endringslogg for theme-pakken er bevart i
  `packages/css/CHANGELOG.theme.md`.

## Konsekvenser

### Positive konsekvenser

- Konsumenter installerer to pakker i stedet for tre, og versjonene som passer
  sammen er låst med `fixed`.
- `data-color` får autoutfylling med temaets farger hos konsumenter som
  importerer temaet i TypeScript.
- Samme oppsett som Digdir gjør det enkelt å bytte mellom dokumentasjonen
  deres og vår.

### Negative konsekvenser

- Hver endring i temaet gir en ny versjon av både CSS- og React-pakken.
- Konsumenter som bruker et annet tema installerer også vårt. Det er bare
  CSS-filer, så det påvirker ikke bundlen deres.

### Risiko

Konsumenter som ikke flytter importen blir stående på siste versjon av
`@arbeidstilsynet/design-theme`, med tokens som ikke lenger oppdateres.
Deprecation-meldingen i npm og migreringsstegene i endringsloggen skal fange
dette opp.

### Teknisk gjeld som oppstår

- `pnpm tokens:create` bruker fortsatt den utfasede kommandoen
  `designsystemet tokens create`. Den kan ikke flyttes til `output` i samme
  config, siden `design-tokens`-outputen ville overskrevet tokens fra Figma
  ved hvert bygg.

## Alternativer vurdert

1. **Beholde theme som egen pakke.** Forkastet fordi konsumentene må vite
   hvilke versjoner av tre pakker som passer sammen, uten at oppdelingen gir
   dem noe igjen.
2. **Låse versjonen av theme sammen med CSS og React med `fixed`.** Løser
   kompatibiliteten, men gir mange publiseringer av theme-pakken uten
   endringer, og konsumentene må fortsatt installere tre pakker.

## Deltakere

Forfatter: Grunde Thorheim

## Relaterte dokumenter

- [issue #1282](https://github.com/Arbeidstilsynet/design/issues/1282)
- [issue #985](https://github.com/Arbeidstilsynet/design/issues/985)
- [ADR-0001 - Repostruktur for nytt designsystem](./adr-0001-repo-init.md)
- [ADR-0002 - Pakkeversjonering](./adr-0002-pakkeversjonering.md)
- [docs/TOKENS.md](../TOKENS.md)
