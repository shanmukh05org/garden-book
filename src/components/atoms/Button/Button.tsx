import { cva } from "class-variance-authority";
import { cn } from "../../../utils/utils";
import { forwardRef } from "react";
import { ClientOnlyLottie } from "./ClientOnlyLottie";
import spinnerAnimation from "./spinner.json";

type Variants = "primary" | "secondary" | "disabled" | "ternary";
type SizeVariants = "sm" | "md" | "lg";
type BreakpointVariants = "xs" | "sm" | "md" | "lg" | "xl";
type Breakpoints = {
  [K in BreakpointVariants]?: SizeVariants;
};

const buttonStyles = cva(
  [
    "gf-font-haffer",
    "gf-font-medium",
    "gf-min-w-32",
    "gf-px-6",
    "gf-focus:outline-none",
    "gf-border-none",
    "gf-transition-colors",
    "gf-duration-500",
  ],
  {
    variants: {
      variant: {
        primary: "gf-text-white gf-bg-button-primary",
        secondary: "gf-text-white gf-bg-button-secondary",
        ternary: "gf-text-dark-grey gf-bg-button-ternary",
        disabled:
          "gf-bg-button-disabled-bg gf-text-button-disabled-text gf-cursor-not-allowed",
      },
      size: {
        sm: "gf-h-9 gf-rounded-xl gf-text-xs",
        md: "gf-h-10 gf-rounded-xl gf-text-sm",
        lg: "gf-h-12 gf-rounded-2xl gf-text-base",
      },
      breakpointSize: {
        // breakpoint: button size
        "xs:sm": "xs:gf-h-9 xs:gf-rounded-xl xs:gf-text-xs",
        "xs:md": "xs:gf-h-10 xs:gf-rounded-xl xs:gf-text-sm",
        "xs:lg": "xs:gf-h-12 xs:gf-rounded-2xl xs:gf-text-base",
        "sm:sm": "sm:gf-h-9 sm:gf-rounded-xl sm:gf-text-xs",
        "sm:md": "sm:gf-h-10 sm:gf-rounded-xl sm:gf-text-sm",
        "sm:lg": "sm:gf-h-12 sm:gf-rounded-2xl sm:gf-text-base",
        "md:sm": "md:gf-h-9 md:gf-rounded-xl md:gf-text-xs",
        "md:md": "md:gf-h-10 md:gf-rounded-xl md:gf-text-sm",
        "md:lg": "md:gf-h-12 md:gf-rounded-2xl md:gf-text-base",
        "lg:sm": "lg:gf-h-9 lg:gf-rounded-xl lg:gf-text-xs",
        "lg:md": "lg:gf-h-10 lg:gf-rounded-xl lg:gf-text-sm",
        "lg:lg": "lg:gf-h-12 lg:gf-rounded-2xl lg:gf-text-base",
        "xl:sm": "xl:gf-h-9 xl:gf-rounded-xl xl:gf-text-xs",
        "xl:md": "xl:gf-h-10 xl:gf-rounded-xl xl:gf-text-sm",
        "xl:lg": "xl:gf-h-12 xl:gf-rounded-2xl xl:gf-text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

type BreakpointSizeKey = `${BreakpointVariants}:${SizeVariants}`;

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variants;
  size?: SizeVariants;
  breakpoints?: Breakpoints;
  loading?: boolean;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant, size, breakpoints, loading, className, children, ...props },
    ref
  ) => {
    const breakpointClasses = breakpoints
      ? Object.entries(breakpoints)
          .map(([breakpoint, size]) => `${breakpoint}:${size}`)
          .map((key) =>
            buttonStyles({ breakpointSize: key as BreakpointSizeKey })
          )
          .join(" ")
      : "";

    return (
      <button
        ref={ref}
        className={cn(
          "gf-transition-colors gf-duration-300",
          className,
          buttonStyles({
            variant,
            size,
          }),
          breakpointClasses,
          loading
        )}
        disabled={loading || variant === "disabled"}
        {...props}
      >
        <div className="gf-flex gf-justify-center gf-items-center gf-gap-3">
          {children}
          {loading && (
            <ClientOnlyLottie
              animationData={spinnerAnimation}
              loop
              autoplay
              style={{ width: 24, height: 24 }}
            />
          )}
        </div>
      </button>
    );
  }
);
