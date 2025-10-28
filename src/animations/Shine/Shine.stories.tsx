import { Meta, StoryObj } from "@storybook/react";
import { Shine } from "./Shine";
import { CheckIcon, CloseIcon, Typography } from "../../components";

const meta: Meta<typeof Shine> = {
  title: "Animations/Shine",
  component: Shine,
};

export default meta;
type Story = StoryObj<typeof Shine>;

const Content = () => {
  return (
    <div className="gf-relative gf-flex gf-justify-between gf-items-center gf-bg-white/25 gf-backdrop-blur-[20px] gf-rounded-2xl gf-overflow-hidden gf-px-4 gf-py-2 gf-w-full">
      <CheckIcon />
      <Typography size="h4" weight="bold">
        congrats, swap successful!
      </Typography>
      <CloseIcon className="gf-cursor-pointer" />
    </div>
  );
};

export const Default: Story = {
  args: {
    children: <Content />
  }
};