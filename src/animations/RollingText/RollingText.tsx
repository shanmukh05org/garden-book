import { stagger, useAnimate } from "framer-motion";
import { useEffect, forwardRef, useImperativeHandle } from "react";
import { cn } from "../../utils/utils";

type RollingTextProps = {
  value: string;
  isHovered?: boolean;
  className?: string;
  delay?: number;
};

export type RollingTextRef = {
  startAnimation: () => void;
  stopAnimation: () => void;
};

export const RollingText = forwardRef<RollingTextRef, RollingTextProps>(
  ({ value, isHovered, className, delay }, ref) => {
    const alphabets = value.split("");
    const [scope, animate] = useAnimate();

    const startAnimation = () => {
      animate([
        [
          ".gf-letter",
          { y: "-100%" },
          {
            duration: 0.5,
            delay: delay
              ? stagger(0.014, { startDelay: delay })
              : stagger(0.014),
            ease: [0.76, 0, 0.24, 1],
          },
        ],
      ]);
    };

    const stopAnimation = () => {
      animate([
        [
          ".gf-letter",
          { y: "0%" },
          {
            duration: 0.5,
            delay: delay
              ? stagger(0.014, { startDelay: delay })
              : stagger(0.014),
            ease: [0.76, 0, 0.24, 1],
          },
        ],
      ]);
    };

    useImperativeHandle(ref, () => ({
      startAnimation,
      stopAnimation,
    }));

    useEffect(() => {
      if (isHovered) {
        startAnimation();
      } else {
        stopAnimation();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isHovered]);

    useEffect(() => {
      const handleMouseEnter = () => {
        if (!isHovered) {
          startAnimation();
        }
      };

      const handleMouseLeave = () => {
        if (!isHovered) {
          stopAnimation();
        }
      };

      const buttonElement = scope.current;
      if (buttonElement) {
        buttonElement.addEventListener("mouseenter", handleMouseEnter);
        buttonElement.addEventListener("mouseleave", handleMouseLeave);

        return () => {
          buttonElement.removeEventListener("mouseenter", handleMouseEnter);
          buttonElement.removeEventListener("mouseleave", handleMouseLeave);
        };
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [scope, isHovered]);

    return (
      <div ref={scope}>
        <span
          className={cn(
            `gf-flex gf-h-5 gf-items-center gf-justify-start gf-overflow-hidden gf-pr-0.5`,
            className
          )}
        >
          {alphabets.map((char, i) => (
            <span
              data-letter={char}
              className="gf-letter gf-relative gf-h-5 gf-whitespace-pre gf-leading-5 after:gf-absolute after:gf-left-0 after:gf-top-full after:gf-h-5 after:gf-leading-5 after:gf-content-[attr(data-letter)]"
              key={`${char}-${i}`}
            >
              {char}
            </span>
          ))}
        </span>
      </div>
    );
  }
);

RollingText.displayName = "RollingText";
