import { Meta, StoryObj } from "@storybook/react";
import { ScaleY } from "./ScaleY";
import { TimerIcon, Typography } from "../../components/atoms";

const meta: Meta<typeof ScaleY> = {
  title: "Animations/ScaleY",
  component: ScaleY,
  argTypes: {
    triggerAnimation: {
      control: { type: "boolean" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;
const Content = () => {
  return (
    <div className="gf-flex gf-gap-3">
      <TimerIcon />
      <Typography>60s</Typography>
    </div>
  );
};

export const Default: Story = {
  args: {
    triggerAnimation: false,
    children: <Content />,
  },
};