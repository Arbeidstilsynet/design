// upstream: digdir/designsystemet@v1.24.1 apps/www/app/content/components/button/button.stories.tsx
// upstream: digdir/designsystemet@v1.24.1 apps/www/app/content/components/button/metadata.json

import { Button, type ButtonProps } from "@arbeidstilsynet/design-react";
import { PencilWritingIcon } from "@navikt/aksel-icons";
import preview from "../../../.storybook/preview";

const meta = preview.meta({
  title: "designsystemet.no/Button",
  component: Button,
  tags: ["!autodocs"],
  parameters: {
    docs: {
      subtitle: "Button allows users to perform actions.",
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

export const Preview = meta.story({
  args: {
    children: "My button",
  },
});

export const Variants = meta.story(() => (
  <>
    <Button variant="primary">Primary</Button>
    <Button variant="secondary">Secondary</Button>
    <Button variant="tertiary">Tertiary</Button>
  </>
));

export const ColorVariants = meta.story(() => {
  const colorVariants = ["accent", "neutral", "danger"];

  return (
    <>
      {colorVariants.map((color) => (
        <Button
          key={color}
          data-color={color as ButtonProps["data-color"]}
          variant="primary"
        >
          {color}
        </Button>
      ))}
    </>
  );
});

export const Icons = meta.story(() => (
  <>
    <Button icon aria-label="Icon only">
      <PencilWritingIcon aria-hidden />
    </Button>
    <Button>
      <PencilWritingIcon aria-hidden />
      Edit
    </Button>
  </>
));

export const CombinedColors = meta.story(() => (
  <>
    <Button variant="primary" data-color="neutral">
      Publish
    </Button>
    <Button variant="secondary" data-color="neutral">
      Save draft
    </Button>
    <Button variant="tertiary" data-color="danger">
      Delete
    </Button>
  </>
));

export const AsLink = meta.story(() => (
  <Button asChild>
    <a target="_blank" rel="noreferrer" href="https://www.designsystemet.no">
      Go to designsystemet.no
    </a>
  </Button>
));

export const Loading = meta.story(() => (
  <>
    <Button variant="primary" loading>
      Loading…
    </Button>
    <Button variant="secondary" loading>
      Loading…
    </Button>
    <Button variant="tertiary" loading>
      Loading…
    </Button>
  </>
));
