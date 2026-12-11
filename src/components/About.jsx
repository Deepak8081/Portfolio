import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { FiServer, FiCpu, FiDatabase } from "react-icons/fi";

export default function About() {
  return (
    <section id="about" className="py-12 md:py-16 px-6 md:px-10 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="About Me"
          title="I build full-stack web apps end to end."
        />

        {/* 4-Card Row: MOYO Current Focus + 3 Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: MOYO Current Focus */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="rounded-2xl p-6 flex flex-col justify-between border border-slate-800 bg-slate-900/60 hover:border-signal/50 transition-colors"
          >
            <div>
              <p className="text-[13px] font-medium text-signal mb-1.5">
                Current Focus
              </p>
              <h3 className="font-display text-xl font-bold text-white">
                MOYO
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mt-2">
                Developed the customer portal, operations{" "}
                <strong className="text-white font-medium">Admin Panel &amp; CRM</strong>, and booking APIs for 170+ bookable services in Noida.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 mt-4 space-y-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Services:</span>
                <span className="text-signal font-semibold">170+ Bookable</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Backend:</span>
                <span className="text-white font-medium">3 Microservices</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Cloud:</span>
                <span className="text-white font-medium">AWS ap-south-1</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Full-Stack Development */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-2xl p-6 flex flex-col justify-between bg-slate-900/60 border border-slate-800 hover:border-signal/50 transition-colors"
          >
            <div>
              <div className="w-9 h-9 rounded-xl bg-signal/10 border border-signal/30 text-signal flex items-center justify-center mb-4">
                <FiServer className="w-4 h-4" />
              </div>
              <h4 className="font-display text-base font-semibold text-white">
                Full-Stack Development
              </h4>
              <p className="text-slate-300 text-sm leading-relaxed mt-2">
                I build responsive client applications with{" "}
                <strong className="text-white font-medium">React &amp; Next.js</strong> backed by reliable{" "}
                <strong className="text-white font-medium">NestJS</strong> and Express.js APIs.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800 mt-4">
              {["React", "Next.js", "NestJS", "TypeScript"].map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-base border border-slate-800 text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Cloud & CI/CD Pipelines */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="rounded-2xl p-6 flex flex-col justify-between bg-slate-900/60 border border-slate-800 hover:border-signal/50 transition-colors"
          >
            <div>
              <div className="w-9 h-9 rounded-xl bg-signal/10 border border-signal/30 text-signal flex items-center justify-center mb-4">
                <FiCpu className="w-4 h-4" />
              </div>
              <h4 className="font-display text-base font-semibold text-white">
                Cloud &amp; CI/CD Pipelines
              </h4>
              <p className="text-slate-300 text-sm leading-relaxed mt-2">
                Automating delivery cycles using{" "}
                <strong className="text-white font-medium">Docker</strong> containerization, GitHub Actions, and Jenkins on{" "}
                <strong className="text-white font-medium">AWS EC2</strong>.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800 mt-4">
              {["Docker", "AWS EC2", "CI/CD", "Redis"].map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-base border border-slate-800 text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Database Optimization */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="rounded-2xl p-6 flex flex-col justify-between bg-slate-900/60 border border-slate-800 hover:border-signal/50 transition-colors"
          >
            <div>
              <div className="w-9 h-9 rounded-xl bg-signal/10 border border-signal/30 text-signal flex items-center justify-center mb-4">
                <FiDatabase className="w-4 h-4" />
              </div>
              <h4 className="font-display text-base font-semibold text-white">
                Database Optimization
              </h4>
              <p className="text-slate-300 text-sm leading-relaxed mt-2">
                Structuring relational models in{" "}
                <strong className="text-white font-medium">PostgreSQL</strong> with Knex.js &amp; Prisma. Tuning query performance, connection pooling, and indexes.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-800 mt-4">
              {["PostgreSQL", "Prisma", "Knex.js", "MongoDB"].map((t) => (
                <span
                  key={t}
                  className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-base border border-slate-800 text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
