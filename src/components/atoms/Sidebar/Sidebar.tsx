import { FC, HTMLAttributes } from "react";
import { cn } from "../../../utils/utils";
import { cva, VariantProps } from "class-variance-authority";
import { Opacity } from "../Opacity/Opacity";
import { RemoveScroll } from "react-remove-scroll";
import { ClientOnly } from "../ClientOnly/ClientOnly";

const sidebarStyles = cva(
  "gf-fixed gf-inset-y-0 gf-right-0 gf-transition-transform gf-duration-200 gf-bg-white gf-backdrop-blur-sm gf-p-4",
  {
    variants: {
      open: {
        true: "gf-translate-x-0",
        false: "gf-translate-x-full",
      },
      size: {
        small: "gf-w-full md:gf-w-[360px]",
        large: "gf-w-full md:gf-w-[480px]",
      },
    },
    defaultVariants: {
      open: false,
    },
  }
);

export type SidebarProps = HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof sidebarStyles>;

export const Sidebar: FC<SidebarProps> = ({
  open,
  size,
  children,
  className,
  ...props
}) => {
  return (
    <ClientOnly>
      <RemoveScroll removeScrollBar={false} enabled={!!open}>
        <Opacity
          level={"medium"}
          className={cn(sidebarStyles({ open, size, className }))}
          {...props}
        >
          {children}
        </Opacity>
      </RemoveScroll>
    </ClientOnly>
  );
};
