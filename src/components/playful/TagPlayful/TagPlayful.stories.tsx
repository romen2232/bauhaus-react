import type { Meta, StoryObj } from "@storybook/react-vite";
import { TagPlayful } from "./TagPlayful";

const meta: Meta<typeof TagPlayful> = { title: "Playful/TagPlayful", component: TagPlayful };
export default meta;

export const Set: StoryObj<typeof TagPlayful> = {
  render: () => (
    <div className="flex gap-2">
      <TagPlayful tone="pink">Label one</TagPlayful>
      <TagPlayful tone="yellow">Label two</TagPlayful>
      <TagPlayful tone="blue">Label three</TagPlayful>
    </div>
  ),
};
