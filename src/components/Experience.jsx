import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll } from "motion/react";
import { experiences } from "../data/data";
import SectionHeading from "./SectionHeading";
import { FiCalendar, FiCheckCircle } from "react-icons/fi";

function ExperienceItem({ exp, index }) {
  const isCurrent = index === 0;
  const shouldReduceMotion = useReducedMotion();
  const itemRef = useRef(null);
  const reached = useInView(itemRef, { once: true, margin: "-25% 0px -25% 0px" });

  return (
    <motion.div
      ref={itemRef}
      initial={shouldReduceMotion ? false : { opacity: 0, x: 16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative group"
    >
      {/* Timeline Node: fills cyan when reached */}
      <span
        className={`absolute -left-[27px] md:-left-[35px] top-1.5 w-4 h-4 rounded-full border-2 transition-colors duration-300 ${
          isCurrent || reached
            ? "bg-signal border-signal"
            : "bg-base border-slate-700"
        }`}
      />

      {/* Card Container */}
      <div className="rounded-2xl p-6 md:p-7 bg-slate-900/60 border border-slate-800 hover:border-signal/50 transition-colors duration-200">
        {/* Header Row: Role, Company & Date */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h3 className="font-display text-xl md:text-2xl font-bold text-white">
                {exp.role}
              </h3>
              {isCurrent && (
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-signal/10 border border-signal/30 text-signal">
                  Current Role
                </span>
              )}
            </div>
            <p className="text-sm text-signal mt-1 font-medium">
              {exp.company}
            </p>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs text-slate-300 bg-base px-3 py-1 rounded-full border border-slate-800 self-start sm:self-auto">
            <FiCalendar className="w-3.5 h-3.5 text-signal" />
            <span>{exp.date}</span>
          </div>
        </div>

        {/* Bullet Highlights (15px) */}
        {exp.highlights && exp.highlights.length > 0 && (
          <div className="space-y-2 mb-5">
            {exp.highlights.map((h, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2.5 text-[15px] text-slate-200 leading-relaxed"
              >
                <FiCheckCircle className="w-4 h-4 text-signal shrink-0 mt-1" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        )}

        {/* Skills Tech Tags (stagger in) */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {exp.skills.map((s, tagIdx) => (
            <motion.span
              key={s}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.35,
                delay: tagIdx * 0.03,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-mono text-[11px] text-slate-300 bg-base border border-slate-800 rounded-lg px-2.5 py-1"
            >
              {s}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const timelineRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 70%"],
  });

  return (
    <section id="experience" className="py-12 md:py-16 px-6 md:px-10 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Career Timeline"
          title="Where I've Contributed"
        />

        <div ref={timelineRef} className="relative pl-6 md:pl-10">
          {/* Base vertical timeline track */}
          <div className="absolute left-[5px] md:left-[9px] top-3 bottom-3 w-[2px] bg-slate-800" />
          {/* Scroll-linked animated cyan line */}
          <motion.div
            style={{ scaleY: shouldReduceMotion ? 1 : scrollYProgress }}
            className="absolute left-[5px] md:left-[9px] top-3 bottom-3 w-[2px] origin-top bg-gradient-to-b from-cyan-400 via-cyan-500 to-cyan-400/40"
          />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <ExperienceItem key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
