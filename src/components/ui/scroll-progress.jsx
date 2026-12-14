import { motion, useScroll } from "motion/react";
import { cn } from "../../lib/utils";

export function ScrollProgress({ className, ...props }) {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className={cn(
        "fixed inset-x-0 top-0 z-[100] h-[2px] origin-left bg-gradient-to-r from-cyan-400 to-cyan-600",
        className
      )}
      style={{
        scaleX: scrollYProgress,
      }}
      {...props}
    />
  );
}
