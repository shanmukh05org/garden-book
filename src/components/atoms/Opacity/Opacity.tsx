import { cn } from "../../../utils/utils";
import { cva, VariantProps } from "class-variance-authority";
import React from "react";

export type OpacityVariants = "extra-light" | "light" | "medium" | "semi-dark" | "full";

const OpacityStyles = cva("gf-bg-white", {
  variants: {
    level: {
      "extra-light": "gf-bg-opacity-10",
      light: "gf-bg-opacity-25",
      medium: "gf-bg-opacity-50",
      "semi-dark": "gf-bg-opacity-75",
      full: "gf-bg-opacity-100",
    },
  },
  defaultVariants: {
    level: "full",
  },
});

export type OpacityProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof OpacityStyles> & {
    children: React.ReactNode;
  };

export const Opacity: React.FC<OpacityProps> = ({
  level,
  className,
  children,
  ...props
}) => {
  return (
    <div {...props} className={cn(OpacityStyles({ level }), className)}>
      {children}
    </div>
  );
};
