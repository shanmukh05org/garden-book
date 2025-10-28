import { cva } from "class-variance-authority";
import { cn } from "../../../utils/utils";

type SizeVariants = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
type WeightVariants =
  | "thin"
  | "light"
  | "regular"
  | "medium"
  | "semibold"
  | "bold"
  | "heavy"
  | "black";
type breakpointVariants = "xs" | "sm" | "md" | "lg" | "xl";
type Breakpoints = {
  [K in breakpointVariants]?: SizeVariants;
};

const typographyStyles = cva(["gf-font-haffer gf-text-dark-grey"], {
  variants: {
    size: {
      h1: "gf-text-[32px] gf-leading-[40px]",
      h2: "gf-text-xl gf-leading-[20px]",
      h3: "gf-text-base gf-leading-[20px]",
      h4: "gf-text-sm gf-leading-[20px]",
      h5: "gf-text-xs gf-leading-[16px]",
      h6: "gf-text-[10px] gf-leading-[12px]",
    },
    weight: {
      thin: "gf-font-thin",
      light: "gf-font-light",
      regular: "gf-font-regular",
      medium: "gf-font-medium",
      semibold: "gf-font-semibold",
      bold: "gf-font-bold",
      heavy: "gf-font-heavy",
      black: "gf-font-black",
    },
    breakpointSize: {
      "xs:h1": "xs:gf-text-[32px] xs:gf-leading-[48px]",
      "xs:h2": "xs:gf-text-xl xs:gf-leading-7",
      "xs:h3": "xs:gf-text-base xs:gf-leading-6",
      "xs:h4": "xs:gf-text-sm xs:gf-leading-5",
      "xs:h5": "xs:gf-text-xs xs:gf-leading-4",
      "xs:h6": "xs:gf-text-[10px] xs:gf-leading-3",
      "sm:h1": "sm:gf-text-[32px] sm:gf-leading-[48px]",
      "sm:h2": "sm:gf-text-xl sm:gf-leading-7",
      "sm:h3": "sm:gf-text-base sm:gf-leading-6",
      "sm:h4": "sm:gf-text-sm sm:gf-leading-5",
      "sm:h5": "sm:gf-text-xs sm:gf-leading-4",
      "sm:h6": "sm:gf-text-[10px] sm:gf-leading-3",
      "md:h1": "md:gf-text-[32px] md:gf-leading-[48px]",
      "md:h2": "md:gf-text-xl md:gf-leading-7",
      "md:h3": "md:gf-text-base md:gf-leading-6",
      "md:h4": "md:gf-text-sm md:gf-leading-5",
      "md:h5": "md:gf-text-xs md:gf-leading-4",
      "md:h6": "md:gf-text-[10px] md:gf-leading-3",
      "lg:h1": "lg:gf-text-[32px] lg:gf-leading-[48px]",
      "lg:h2": "lg:gf-text-xl lg:gf-leading-7",
      "lg:h3": "lg:gf-text-base lg:gf-leading-6",
      "lg:h4": "lg:gf-text-sm lg:gf-leading-5",
      "lg:h5": "lg:gf-text-xs lg:gf-leading-4",
      "lg:h6": "lg:gf-text-[10px] lg:gf-leading-3",
      "xl:h1": "xl:gf-text-[32px] xl:gf-leading-[48px]",
      "xl:h2": "xl:gf-text-xl xl:gf-leading-7",
      "xl:h3": "xl:gf-text-base xl:gf-leading-6",
      "xl:h4": "xl:gf-text-sm xl:gf-leading-5",
      "xl:h5": "xl:gf-text-xs xl:gf-leading-4",
      "xl:h6": "xl:gf-text-[10px] xl:gf-leading-3",
    },
    defaultVariants: {
      size: "h3",
      weight: "medium",
    },
  },
});

type breakpointSizeKey = `${breakpointVariants}:${SizeVariants}`;

type BaseTypographyProps = {
  size?: SizeVariants;
  weight?: WeightVariants;
  breakpoints?: Breakpoints;
  as?: "div" | "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "a";
};

type TypographyProps = BaseTypographyProps &
  (
    | (React.HTMLAttributes<HTMLDivElement> & { as?: "div" })
    | (React.HTMLAttributes<HTMLSpanElement> & { as?: "span" })
    | (React.HTMLAttributes<HTMLParagraphElement> & { as?: "p" })
    | (React.HTMLAttributes<HTMLHeadingElement> & {
        as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
      })
    | (React.AnchorHTMLAttributes<HTMLAnchorElement> & { as: "a" })
  );

/**
 * Typography component
 * @param size - default size of the text => "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
 * @param weight - weight of the text => "thin" | "light" | "regular" | "medium" | "semibold" | "bold" | "heavy" | "black"
 * @param breakpoints - Breakpoints for the text size => { [key in ["xs","sm","md","lg","xl"]]: SizeVariants }
 * @param as -HTML element to render as => "div" | "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "a"
 * @default size - "h3"  weight - "medium" as - "span"
 */
export const Typography: React.FC<TypographyProps> = ({
  as: Component = "span",
  size,
  weight = "regular",
  breakpoints,
  className,
  ...props
}) => {
  const breakpointClasses = breakpoints
    ? Object.entries(breakpoints)
        .map(([breakpoint, size]) => `${breakpoint}:${size}`)
        .map((key) =>
          typographyStyles({ breakpointSize: key as breakpointSizeKey })
        )
        .join(" ")
    : "";

  return (
    <Component
      className={cn(
        typographyStyles({
          size,
          weight,
          className,
        }),
        breakpointClasses
      )}
      {...(props as React.HTMLAttributes<HTMLElement>)}
    />
  );
};
