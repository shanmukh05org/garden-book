import { Meta, StoryObj } from "@storybook/react";
import { Opacity } from "./Opacity";
import { Typography } from "../Typography/Typography";
import { CloseIcon } from "../Icons";
import { Button } from "../Button/Button";
const meta: Meta<typeof Opacity> = {
  title: "Atoms/BgOpacity",
  component: Opacity,
  tags: ["autodocs"],
  argTypes: {
    level: {
      control: {
        type: "select",
        options: ["extra-light", "light", "medium", "semi-dark", "full"],
      },
    },
    className: {
      control: { type: "text" },
    },
  },
  parameters: {
    backgrounds: {
      default: "green",
      values: [{ name: "green", value: "#c3ece2" }],
    },
  },
};
export default meta;
type Story = StoryObj<typeof meta>;
const Content = () => {
  return (
    <div className="gf-rounded-lg gf-max-w-lg gf-mx-auto">
      <div className="gf-flex gf-justify-between gf-items-center gf-mb-4">
        <Typography size="h4" weight="bold">
          Referrals
        </Typography>
        <CloseIcon />
      </div>
      <Typography size="h3" weight="medium">
        Enter your referral code to get 3% cashback on transaction fees for a
        limited time!
      </Typography>
      <div className="gf-mt-6 gf-p-4 gf-rounded-2xl gf-bg-white/25 gf-items-center gf-shadow-sm">
        <Typography size="h5" weight="bold">
          Your friend's referral code
        </Typography>
        <div className="gf-flex gf-gap-3 gf-mt-4 gf-items-center">
          <input
            id="referral-code"
            className="gf-w-3/4 gf-px-4 gf-py-2.5 gf-rounded-2xl gf-bg-white focus:gf-outline-none"
            placeholder="Enter Code"
          />
          <Button variant="disabled">Submit</Button>
        </div>
      </div>
    </div>
  );
};

export const Full: Story = {
  args: {
    level: "full",
    className: "gf-p-5 gf-rounded-xl gf-w-1/2 gf-mx-auto",
    children: <Content />,
  },
};

export const SemiDark: Story = {
  args: {
    level: "semi-dark",
    className: "gf-p-5 gf-rounded-xl gf-w-1/2 gf-mx-auto",
    children: <Content />,
  },
};

export const Medium: Story = {
  args: {
    level: "medium",
    className: "gf-p-5 gf-rounded-xl gf-w-1/2 gf-mx-auto",
    children: <Content />,
  },
};

export const Light: Story = {
  args: {
    level: "light",
    className: "gf-p-5 gf-rounded-xl gf-w-1/2 gf-mx-auto",
    children: <Content />,
  },
};

export const ExtraLight: Story = {
  args: {
    level: "extra-light",
    className: "gf-p-5 gf-rounded-xl gf-w-1/2 gf-mx-auto",
    children: <Content />,
  },
};
