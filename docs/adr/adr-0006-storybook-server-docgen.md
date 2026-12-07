# 0006 - Server-side docgen i Storybook erstatter docgen-wrappere

## Status

- [x] Foreslått (dato: 2026-12-07)
- [x] Akseptert (dato: 2026-12-07)
- [ ] Avvist (dato: ÅÅÅÅ-MM-DD)
- [ ] Erstattet (dato: ÅÅÅÅ-MM-DD) _lenke til ADR som erstatter denne_

## Kontekst

[ADR-0004](./adr-0004-storybook-docgen-wrappers.md) innførte genererte
wrappere for Digdir-komponentene fordi react-docgen-typescript ikke analyserer
`node_modules`, og autodocs derfor viste feil prop-typer.

Storybook 11 bruker server-side docgen (`docgenServer`) som standard. Den går ut
fra importene i story-filene og spør TypeScript-API-et om typen til hver
komponent, også når den er deklarert i en `.d.ts`-fil i `node_modules`.

## Beslutning

Vi fjerner docgen-wrapperne, generatoren og dekningstesten.
`@arbeidstilsynet/design-react` aliases i Storybook direkte til
`packages/react/src`.

En sammenligning av bygg med og uten wrappere ga identiske prop-tabeller og
kodesnutter for alle 88 komponenter.

## Konsekvenser

### Positive konsekvenser

- Ingen generert kode å holde oppdatert når `digdir.ts` endres.

### Negative konsekvenser

- I Storybook 11.0 oppdateres ikke kodesnutter når args endres i Controls.
  Dette skal være rettet senest i 11.1.

### Risiko

- Slås `docgenServer` av, mister Digdir-komponentene de riktige typene igjen.
  Da må wrapperne hentes tilbake fra git.

## Alternativer vurdert

1. **Beholde wrapperne.** Forkastet — de gir ingen forskjell med server-side
   docgen.
2. **`docgenServer: false` og fortsatt react-docgen-typescript.** Forkastet —
   builder-docgen er avviklet og fjernes i Storybook 12.

## Deltakere

## Relaterte dokumenter

- [ADR-0004 - Docgen-wrappere for Digdir-komponenter i Storybook](./adr-0004-storybook-docgen-wrappers.md)
- [Storybook migreringsguide: `docgenServer` is stable and enabled by default](https://github.com/storybookjs/storybook/blob/v11.0.2/MIGRATION.md#docgenserver-is-stable-and-enabled-by-default)
