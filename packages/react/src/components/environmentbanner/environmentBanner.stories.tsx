import { BugIcon } from "@navikt/aksel-icons";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview";
import { expect } from "storybook/test";
import { Button, EnvironmentBanner, Header } from "../..";
import type { EnvironmentBannerProps } from "..";
import { HeaderStoriesTitle } from "../header/stories-helpers/headerStoriesTitle";

const meta = preview.meta({
  title: "Arbeidstilsynet/EnvironmentBanner",
  component: EnvironmentBanner,
  parameters: {
    layout: "fullscreen",
    customStyles: {
      padding: "0",
    },
  },
  args: {
    children: "Testmiljø",
  },
});

export const Preview = meta.story({});

/**
 * Place the banner directly above `Header`.
 */
export const WithHeader = meta.story({
  render: (args) => (
    <>
      <EnvironmentBanner {...args} />
      <Header>
        <HeaderStoriesTitle />
      </Header>
    </>
  ),
});

/**
 * Use `icon` for a custom icon, `data-color` for another color and
 * `closeButton={false}` to remove the close button.
 */
export const Variants = meta.story({
  render: () => (
    <div style={{ display: "grid", gap: "var(--ds-size-4)" }}>
      <EnvironmentBanner aria-label="Standard">Testmiljø</EnvironmentBanner>
      <EnvironmentBanner aria-label="Uten lukkeknapp" closeButton={false}>
        Verifikasjon
      </EnvironmentBanner>
      <EnvironmentBanner
        aria-label="Egendefinert ikon og farge"
        icon={<BugIcon aria-hidden />}
        data-color="info"
      >
        Utvikling
      </EnvironmentBanner>
      <EnvironmentBanner aria-label="Uten ikon" icon={null}>
        Uten ikon
      </EnvironmentBanner>
    </div>
  ),
  parameters: {
    chromatic: { disableSnapshot: false },
  },
});

function ClosableDemo(args: EnvironmentBannerProps) {
  const [closed, setClosed] = useState(false);

  if (closed) {
    return (
      <div style={{ padding: "var(--ds-size-4)" }}>
        <Button variant="secondary" onClick={() => setClosed(false)}>
          Vis banneret igjen
        </Button>
      </div>
    );
  }

  return <EnvironmentBanner {...args} onClose={() => setClosed(true)} />;
}

/**
 * The banner hides itself when closed. Use `onClose` to react to it, e.g. to
 * remember the choice for the session.
 */
export const Closable = meta.story({
  render: (args) => <ClosableDemo {...args} />,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Lukk" }));
    await expect(canvas.queryByRole("complementary")).not.toBeInTheDocument();

    await userEvent.click(
      canvas.getByRole("button", { name: "Vis banneret igjen" }),
    );
    await expect(canvas.getByRole("complementary")).toBeInTheDocument();
  },
});
