// upstream: digdir/designsystemet@v1.24.1 packages/react/src/components/avatar-stack/avatar-stack.chromatic.tsx

// Gnist: @arbeidstilsynet/design-react exports EXPERIMENTAL_AvatarStack (AvatarStack not yet re-exported in digdir.ts).
import { EXPERIMENTAL_AvatarStack } from "@arbeidstilsynet/design-react";
import preview from "../../../.storybook/preview";
import { createSingleStory } from "../../../utils/create-single-story";
import * as AvatarStackStories from "./AvatarStack.stories";

const meta = preview.meta({
  title: "Chromatic/AvatarStack",
  component: EXPERIMENTAL_AvatarStack,
  tags: ["chromatic", "!autodocs"],
  parameters: {
    layout: "padded",
  },
});

export const Snapshots = meta.story(createSingleStory(AvatarStackStories));
