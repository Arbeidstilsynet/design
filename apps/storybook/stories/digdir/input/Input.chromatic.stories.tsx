// upstream: digdir/designsystemet@v1.24.1 packages/react/src/components/input/input.chromatic.tsx

import { Input } from "@arbeidstilsynet/design-react";
import preview from "../../../.storybook/preview";
import { createSingleStory } from "../../../utils/create-single-story";
import * as InputStories from "./Input.stories";

const meta = preview.meta({
  title: "Chromatic/Input",
  component: Input,
  tags: ["chromatic", "!autodocs"],
  parameters: {
    layout: "padded",
  },
});

export const Snapshots = meta.story(createSingleStory(InputStories));
