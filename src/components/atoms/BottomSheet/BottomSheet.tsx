import { FC, ReactNode } from "react";
import { Drawer } from "vaul";
import { ClientOnly } from "../ClientOnly/ClientOnly";

type BottomSheetProps = {
  children: ReactNode;
  open: boolean;
  onOpenChange?: (open: boolean) => void;
};

export const BottomSheet: FC<BottomSheetProps> = ({
  children,
  open,
  onOpenChange,
}) => {
  return (
    <ClientOnly>
      <Drawer.Root open={open} onOpenChange={onOpenChange}>
        <Drawer.Overlay className="gf-fixed gf-inset-0 gf-z-50 gf-h-screen gf-w-screen gf-bg-dark-grey gf-bg-opacity-40 gf-transition-colors gf-duration-500 gf-ease-cubic-in-out" />
        <Drawer.Portal>
          <Drawer.Content className="gf-fixed gf-bottom-0 gf-z-50 gf-h-fit gf-w-full gf-rounded-t-xl gf-bg-white/50 gf-px-4 gf-py-4 gf-outline-none gf-backdrop-blur-[20px]">
            <div className="gf-mx-auto gf-mb-3 gf-h-1 gf-w-[60px] gf-rounded-full gf-bg-white/30" />
            <div className="gf-scrollbar-hide gf-flex gf-max-h-[90vh] gf-flex-col gf-gap-5 gf-overflow-y-scroll">
              {children}
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </ClientOnly>
  );
};
