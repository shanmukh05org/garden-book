import { cubicBezier, motion } from "framer-motion";

interface ScaleYProps {
  children: React.ReactNode;
  triggerAnimation: boolean;
}

/**
 * ScaleY animation
 * @param triggerAnimation - true fires the animation
 * @param children - component to animate
 * @default triggerAnimation - true
 */
export const ScaleY = ({ children, triggerAnimation }: ScaleYProps) => {
  const animate = {
    animation: {
      scaleY: [0, 1],
      opacity: [0, 1],
      transition: {
        duration: 0.5,
        ease: cubicBezier(0.84, 0.0, 0.16, 1.0),
        opacity: { duration: 0.2, ease: "easeInOut" },
        once: true,
      },
    },
    idle: {
      scaleY: 1,
      opacity: 1,
    },
  };
  return (
    <motion.div
      animate={triggerAnimation ? "animation" : "idle"}
      variants={animate}
      style={{ transformOrigin: "bottom" }}
    >
      {children}
    </motion.div>
  );
};
