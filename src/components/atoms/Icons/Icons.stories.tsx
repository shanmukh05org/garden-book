import React from "react";
import { Meta, StoryFn } from "@storybook/react";
import * as Icons from ".";
import { JSX } from "react/jsx-runtime";

export default {
  title: "Atoms/Icons",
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
    {Object.keys(Icons).map((iconName) => {
      const IconComponent = Icons[iconName as keyof typeof Icons];
      return (
        <div key={iconName} className="gf-flex gf-flex-col gf-items-center">
          <h3 className="gf-mb-2 gf-text-center">{iconName}</h3>
          <IconComponent {...args} />
        </div>
      );
    })}
  </div>
);

export const AllIcons = Template.bind({});
