import { FC, ReactNode, HTMLAttributes } from "react";
import { cn } from "../../../utils/utils";
import { RadioCheckedIcon, RadioUncheckedIcon } from "../../atoms";

type ChipProps = HTMLAttributes<HTMLDivElement> & {
  children?: ReactNode;
  className?: string;
};

/**
 * Chip
 * @param children content within the chip
 * @param props additional div props to be spread
 * @returns Chip component
 */
const Chip: FC<ChipProps> & {
  CheckBox: FC<CheckBoxProps>;
  Logo: FC<LogoProps>;
} = ({ children, className, ...props }) => {
  return (
    <div
      className={cn(
        "gf-flex gf-items-center gf-rounded-full gf-text-dark-grey gf-font-medium gf-w-max gf-bg-white gf-gap-x-2",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

type CheckBoxProps = HTMLAttributes<HTMLDivElement> & {
  checked: boolean;
};

/**
 * CheckBox
 * @param checked checkbox active or not
 * @returns CheckBox Icon component
 */
const CheckBox: FC<CheckBoxProps> = ({ checked }) => (
  <>
    {checked ? (
      <RadioCheckedIcon className="gf-w-4 gf-sm:w-5" />
    ) : (
      <RadioUncheckedIcon className="gf-w-4 gf-sm:w-5" />
    )}
  </>
);

type LogoProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode;
};

/**
 * Logo
 * @param children home for the logo
 * @param props additional div props to be spread
 * @returns Logo component
 */
const Logo: FC<LogoProps> = ({ children, ...props }) => (
  <div className="gf-flex gf-items-center gf-justify-center" {...props}>
    {children}
  </div>
);

Chip.CheckBox = CheckBox;
Chip.Logo = Logo;

export { Chip };
