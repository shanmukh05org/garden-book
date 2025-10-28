import { StoryObj } from "@storybook/react";
import { Chip } from "./Chip";
import { GardenLogo, Typography } from "../../atoms";

const meta = {
  title: "Molecules/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    backgrounds: {
      default: "green",
      values: [{ name: "green", value: "#c3ece2" }],
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

const defaultContent = (
  <Typography size="h4" breakpoints={{ sm: "h3" }}>
    250 SEED
  </Typography>
);
const logo = (
  <Chip.Logo>
    <GardenLogo height="20px" width="20px" />
  </Chip.Logo>
);
const checkbox = <Chip.CheckBox checked={false} />;
const checkedCheckbox = <Chip.CheckBox checked={true} />;

export const Unchecked: Story = {
  args: {
    className: "gf-px-3 gf-py-1",
    children: defaultContent,
  },
};

export const UncheckedTrailing: Story = {
  args: {
    className: "gf-pl-3 gf-pr-2 gf-py-1",
    children: (
      <>
        {defaultContent}
        {checkbox}
      </>
    ),
  },
};

export const CheckedTrailing: Story = {
  args: {
    className: "gf-pl-3 gf-pr-2 gf-py-1",
    children: (
      <>
        {defaultContent}
        {checkedCheckbox}
      </>
    ),
  },
};

export const UncheckedLeading: Story = {
  args: {
    className: "gf-pl-2 gf-pr-3 gf-py-1",
    children: (
      <>
        {checkbox}
        {defaultContent}
      </>
    ),
  },
};

export const CheckedLeading: Story = {
  args: {
    className: "gf-pl-2 gf-pr-3 gf-py-1",
    children: (
      <>
        {checkedCheckbox}
        {defaultContent}
      </>
    ),
  },
};

export const UncheckedBoth: Story = {
  args: {
    className: "gf-px-2 gf-py-1",
    children: (
      <>
        {logo}
        {defaultContent}
        {checkbox}
      </>
    ),
  },
};

export const CheckedBoth: Story = {
  args: {
    className: "gf-px-2 gf-py-1",
    children: (
      <>
        {logo}
        {defaultContent}
        {checkedCheckbox}
      </>
    ),
  },
};

export const UncheckedLogo: Story = {
  args: {
    className: "gf-pl-2 gf-pr-3 gf-py-1",
    children: (
      <>
        {logo}
        {defaultContent}
      </>
    ),
  },
};
