// upstream: digdir/designsystemet@v1.24.1 apps/www/app/content/components/search/search.stories.tsx
// upstream: digdir/designsystemet@v1.24.1 apps/www/app/content/components/search/metadata.json

import {
  Button,
  Divider,
  EXPERIMENTAL_Suggestion,
  Field,
  Input,
  Label,
  Paragraph,
  Search,
} from "@arbeidstilsynet/design-react";
import { useState } from "react";
import preview from "../../../.storybook/preview";

const meta = preview.meta({
  title: "designsystemet.no/Search",
  component: Search,
  // Gnist: so Controls shows a tab per compound part.
  subcomponents: {
    "Search.Input": Search.Input,
    "Search.Clear": Search.Clear,
    "Search.Button": Search.Button,
  },
  tags: ["!autodocs"],
  parameters: {
    docs: {
      subtitle:
        "Search allows users to quickly find relevant content on a website or in an application. The component consists of a search field, with or without a search button.",
    },
    customStyles: {
      display: "flex",
      flexDirection: "row",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "var(--ds-size-4)",
    },
  },
});

export const Preview = meta.story(() => (
  <Input type="search" aria-label="Search" />
));

export const WithInput = meta.story(() => (
  <Field>
    <Label>Search</Label>
    <Input type="search" />
  </Field>
));

export const WithLabel = meta.story(() => (
  <Field>
    <Label>Search for cats</Label>
    <EXPERIMENTAL_Suggestion>
      <EXPERIMENTAL_Suggestion.Input type="text" name="cat-search" />
      <EXPERIMENTAL_Suggestion.Clear />
      <Button type="submit">Search</Button>
    </EXPERIMENTAL_Suggestion>
  </Field>
));

export const WithClear = meta.story(() => (
  <EXPERIMENTAL_Suggestion>
    <EXPERIMENTAL_Suggestion.Input type="search" aria-label="Search" />
    <EXPERIMENTAL_Suggestion.Clear />
  </EXPERIMENTAL_Suggestion>
));

export const WithSearchButton = meta.story(() => (
  <>
    <EXPERIMENTAL_Suggestion>
      <EXPERIMENTAL_Suggestion.Input type="text" aria-label="Search" />
      <EXPERIMENTAL_Suggestion.Clear />
      <Button type="submit">Search</Button>
    </EXPERIMENTAL_Suggestion>

    <Divider style={{ marginTop: "var(--ds-size-4)" }} />

    <EXPERIMENTAL_Suggestion>
      <EXPERIMENTAL_Suggestion.Input type="text" aria-label="Search" />
      <EXPERIMENTAL_Suggestion.Clear />
      <Button type="submit" variant="secondary">
        Search
      </Button>
    </EXPERIMENTAL_Suggestion>
  </>
));

export const Form = meta.story({
  render: function Form() {
    const [submittedValue, setSubmittedValue] = useState<string>();

    return (
      <>
        <form
          onSubmit={(e) => {
            // Prevent navigation from Storybook
            e.preventDefault();
            setSubmittedValue(
              new FormData(e.currentTarget).get("search")?.toString(),
            );
          }}
        >
          <EXPERIMENTAL_Suggestion>
            <EXPERIMENTAL_Suggestion.Input
              type="text"
              name="search"
              aria-label="Search"
            />
            <EXPERIMENTAL_Suggestion.Clear />
            <Button type="submit">Search</Button>
          </EXPERIMENTAL_Suggestion>
        </form>

        <Paragraph data-size="md" style={{ marginTop: "var(--ds-size-2)" }}>
          Submitted value: {submittedValue}
        </Paragraph>
      </>
    );
  },
  parameters: {
    customStyles: { flexDirection: "column", alignItems: "flex-start" },
  },
});
