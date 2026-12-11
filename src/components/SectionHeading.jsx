import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title }) {
  const cleanLabel = eyebrow
    ? eyebrow.replace(/^\d+\s*[—-]\s*/i, "").trim()
    : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="mb-8 md:mb-10 relative"
    >
      {cleanLabel && (
        <p className="text-[13px] font-medium text-slate-400 mb-2">
          {cleanLabel}
        </p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
        {title}
      </h2>
    </motion.div>
  );
}
