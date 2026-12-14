import { useRef } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";

const getFilter = (v) => (typeof v === "function" ? undefined : v?.filter);

export function BlurFade({
  children,
  className,
  variant,
  duration = 0.5,
  delay = 0,
  offset = 8,
  direction = "up",
  inView = false,
  inViewMargin = "-50px",
  blur = "6px",
  ...props
}) {
  const ref = useRef(null);
  const inViewResult = useInView(ref, { once: true, margin: inViewMargin });
  const isInView = !inView || inViewResult;
  const shouldReduceMotion = useReducedMotion();

  const defaultVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 1, x: 0, y: 0, filter: "blur(0px)" }
      : {
          [direction === "left" || direction === "right" ? "x" : "y"]:
            direction === "right" || direction === "down" ? -offset : offset,
          opacity: 0,
          filter: `blur(${blur})`,
        },
    visible: {
      [direction === "left" || direction === "right" ? "x" : "y"]: 0,
      opacity: 1,
      filter: "blur(0px)",
    },
  };

  const combinedVariants = variant ?? defaultVariants;
  const hiddenFilter = getFilter(combinedVariants.hidden);
  const visibleFilter = getFilter(combinedVariants.visible);
  const shouldTransitionFilter =
    !shouldReduceMotion &&
    hiddenFilter != null &&
    visibleFilter != null &&
    hiddenFilter !== visibleFilter;

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        initial={shouldReduceMotion ? "visible" : "hidden"}
        animate={isInView ? "visible" : "hidden"}
        exit="hidden"
        variants={combinedVariants}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                delay: 0.04 + delay,
                duration,
                ease: [0.22, 1, 0.36, 1],
                ...(shouldTransitionFilter ? { filter: { duration } } : {}),
              }
        }
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
