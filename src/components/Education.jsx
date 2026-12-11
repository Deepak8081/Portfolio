import { motion } from "framer-motion";
import { education } from "../data/data";
import SectionHeading from "./SectionHeading";
import { FiAward, FiCalendar, FiBookOpen } from "react-icons/fi";

export default function Education() {
  return (
    <section
      id="education"
      className="py-12 md:py-16 px-6 md:px-10 bg-surface/30 border-y border-slate-800 relative"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Academic Foundations"
          title="Education"
        />

        <div className="grid md:grid-cols-3 gap-6">
          {education.map((ed, i) => (
            <motion.div
              key={ed.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl p-6 flex flex-col justify-between bg-slate-900/60 border border-slate-800 hover:border-signal/50 transition-colors"
            >
              <div>
                {/* Header Date & Icon */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
                  <span className="text-xs text-slate-300 flex items-center gap-1.5">
                    <FiCalendar className="w-3.5 h-3.5 text-signal" />
                    {ed.date}
                  </span>
                  <span className="w-7 h-7 rounded-lg bg-base border border-slate-800 text-signal flex items-center justify-center">
                    <FiBookOpen className="w-3.5 h-3.5" />
                  </span>
                </div>

                <h3 className="font-display text-base md:text-lg font-bold text-white leading-snug">
                  {ed.school}
                </h3>
                <p className="text-xs text-signal mt-2 font-medium">
                  {ed.degree}
                </p>
                <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                  {ed.desc}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-400">
                  {ed.badgeLabel}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-signal bg-signal/10 border border-signal/30 px-3 py-1 rounded-full">
                  <FiAward className="w-3.5 h-3.5" />
                  {ed.badge}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
