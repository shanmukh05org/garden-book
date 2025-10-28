import React from "react";
import { Meta, StoryFn } from "@storybook/react";
import * as Logos from "."; // Adjust the import path according to your folder structure
import { JSX } from "react/jsx-runtime";

export default {
  title: "Atoms/Logos",
  argTypes: {
    width: {
      control: "text",
    },
    height: {
      control: "text",
    },
  },
} as Meta;

const Template: StoryFn = (
  args: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>
) => (
  <div className="gf-grid gf-grid-cols-4 gf-gap-4">
    {Object.keys(Logos).map((logoName) => {
      const LogoComponent = Logos[logoName as keyof typeof Logos];
      return (
        <div
          key={logoName}
          className="gf-flex gf-flex-col gf-gap-2 gf-items-center gf-border gf-border-black/15 gf-p-2"
        >
          <h3 className="gf-mb-2 gf-text-center">{logoName}</h3>
          <LogoComponent {...args} />
        </div>
      );
    })}
  </div>
);

export const AllLogos = Template.bind({});
