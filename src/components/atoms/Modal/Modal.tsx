import { cva, VariantProps } from "class-variance-authority";
import React, { useEffect, useState } from "react";
import { Opacity, OpacityProps } from "../Opacity/Opacity";
import { RemoveScroll } from "react-remove-scroll";
import { ClientOnly } from "../ClientOnly/ClientOnly";

const modalStyles = cva(
  [
    "gf-fixed gf-inset-0 gf-z-50 gf-flex gf-items-center gf-justify-center gf-min-h-screen gf-transition-all",
  ],
  {
    variants: {
      open: {
        true: "gf-bg-black",
        false: "gf-opacity-0 gf-pointer-events-none",
      },
    },
    defaultVariants: {
      open: false,
    },
  }
);

type ModalProps = VariantProps<typeof modalStyles> & {
  onClose?: () => void;
  children: React.ReactNode;
};

const Modal: React.FC<ModalProps> & {
  Children: React.FC<ChildrenProps>;
} = ({ open, onClose, children }) => {
  //INFO: This is a workaround to prevent the modal from animating out when it first mounts
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    if (open) {
      setHasOpened(true);
    }
  }, [open]);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (onClose) {
      e.stopPropagation();
      onClose();
    }
  };

  return (
    <ClientOnly>
      <RemoveScroll removeScrollBar={false} enabled={!!open}>
        <div
          className={`gf-bg-dark-grey gf-bg-opacity-40 ${modalStyles({
            open,
          })} ${
            hasOpened
              ? open
                ? "gf-animate-fade-in "
                : "gf-animate-fade-out"
              : ""
          }`}
          onClick={handleOverlayClick}
        >
          <div
            className={`gf-transform gf-transition-transform ${
              open ? "gf-animate-scale-in" : "gf-animate-scale-out"
            }`}
          >
            {children}
          </div>
        </div>
      </RemoveScroll>
    </ClientOnly>
  );
};

type ChildrenProps = {
  children: React.ReactNode;
  opacityLevel: OpacityProps["level"];
  className?: string;
};

const Children: React.FC<ChildrenProps> = ({
  children,
  className,
  opacityLevel,
  ...props
}) => {
  const handleStopPropagation = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
  };

  return (
    <Opacity
      level={opacityLevel}
      onClick={handleStopPropagation}
      className={`gf-mx-auto gf-backdrop-blur-md gf-overscroll-contain ${
        className ? className : ""
      }`}
      {...props}
    >
      {children}
    </Opacity>
  );
};

Modal.Children = Children;

export { Modal };
