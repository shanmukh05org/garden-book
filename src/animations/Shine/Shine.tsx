import { motion } from "framer-motion";
import { ReactNode } from "react";

type ShineProps = {
  children: ReactNode;
};

/**
 * Shine animation
 * @param children - component to animate
 */
export const Shine = ({ children }: ShineProps) => {
  return (
    <motion.div className="gf-relative gf-inline-block gf-overflow-hidden gf-rounded-xl gf-w-[300px] before:gf-z-50 before:gf-absolute before:gf-bg-gradient-to-r before:gf-from-transparent before:gf-via-white/50 before:gf-via-50% before:gf-to-transparent before:gf-top-0 before:gf-left-0 before:gf-w-[168px] before:gf-h-full before:gf-animate-shine before:gf-opacity-0">
      {children}
    </motion.div>
  );
};
