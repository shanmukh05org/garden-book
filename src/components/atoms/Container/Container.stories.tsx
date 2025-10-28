import type { Meta, StoryObj } from "@storybook/react";
import { Container } from "./Container";
import { Typography } from "../Typography/Typography";
import { Button } from "../Button/Button";

const meta: Meta<typeof Container> = {
  title: "atoms/Container",
  component: Container,
};

export default meta;
type Story = StoryObj<typeof Container>;

const ExampleContent = () => {
    return (
        <div className="gf-flex gf-flex-col gf-gap-8 gf-w-[350px]">
            <div className="gf-flex gf-flex-col gf-gap-3">
                <Typography as="h2" size="h2" weight="bold">Create new app</Typography>
                <Typography as="h4" size="h4" weight="medium">Create an app to get a live API key with access to Garden SDK.</Typography>
            </div>
            <Button variant="primary" size="lg">Create new app</Button>
        </div>
    )
}

export const Default: Story = {
  args: {
    children: <ExampleContent />,
    className: "gf-bg-white"
  }
};