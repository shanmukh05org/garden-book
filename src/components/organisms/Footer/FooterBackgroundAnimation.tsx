import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

type FooterBackgroundAnimationProps = {
  isMobile: boolean;
  isLogoHovered: boolean;
  maskUrl?: string;
};

type AnimationState = "initial" | "visible" | "exit";

export const FooterBackgroundAnimation = ({
  isMobile,
  isLogoHovered,
  maskUrl,
}: FooterBackgroundAnimationProps) => {
  const [videoSrc] = useState(
    "https://garden-bucket-cdn.s3.eu-central-1.amazonaws.com/flowers_bg.mp4"
  );

  const [animationState, setAnimationState] =
    useState<AnimationState>("initial");

  const videoRef = useRef<HTMLVideoElement>(null);
  const animatedVideoRef = useRef<HTMLVideoElement>(null);

  const maskX = useMotionValue(45);
  const maskPos = useTransform(maskX, (x) => `${x}% center`);

  useEffect(() => {
    if (isLogoHovered) {
      setAnimationState("visible");
    } else {
      setAnimationState("exit");
      const timer = setTimeout(() => {
        setAnimationState("initial");
      }, 800);

      return () => clearTimeout(timer);
    }
  }, [isLogoHovered]);

  return (
    <>
      {/* Hidden video that loads immediately on page load */}
      <video
        key="video-flowers"
        ref={videoRef}
        src={videoSrc}
        autoPlay
        loop
        muted
        controls={false}
        preload="metadata"
        playsInline
        className="gf-pointer-events-none gf-absolute gf-left-0 gf-top-0 gf-z-0 gf-h-full gf-w-screen gf-object-cover gf-opacity-0"
      />
      <AnimatePresence mode="wait">
        <motion.div
          key="hovered"
          animate={animationState}
          variants={{
            initial: { maskPosition: "45%", opacity: 0 },
            visible: { maskPosition: "10%", opacity: 1 },
            exit: {
              maskPosition: "-60%",
              opacity: 0,
              transition: {
                duration: 1.2,
                ease: [0, 0.77, 0.3, 1],
                opacity: {
                  delay: 0.4,
                },
              },
            },
          }}
          transition={{
            duration: 1,
            ease: [0.22, 0.68, 0.88, 0.96],
            delay: 0.15,
            opacity: {
              times: [0, 1, 1, 1],
            },
          }}
          style={{
            maskImage: `linear-gradient(black, black), url('${maskUrl}')`,
            maskComposite: "exclude",
            maskSize: isMobile ? "1200% 200%" : "820% 600%",
            maskPosition: maskPos,
          }}
          className="gf-pointer-events-none gf-absolute gf-left-0 gf-top-0 gf-z-0 gf-h-full gf-w-full gf-overflow-hidden gf-opacity-0"
        >
          <video
            key="video-flowers-animated"
            ref={animatedVideoRef}
            src={videoSrc}
            autoPlay
            loop
            muted
            controls={false}
            preload="metadata"
            playsInline
            className="gf-pointer-events-none gf-h-full gf-w-screen gf-object-cover"
            onCanPlayThrough={() => {
              if (animatedVideoRef.current) {
                animatedVideoRef.current.play().catch(console.error);
              }
            }}
            onLoadStart={() => {
              if (animatedVideoRef.current) {
                animatedVideoRef.current.play().catch(console.error);
              }
            }}
          />
        </motion.div>
      </AnimatePresence>
    </>
  );
};
