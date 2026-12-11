import { useState } from "react";
import { motion } from "framer-motion";
import { Bio } from "../data/data";
import SectionHeading from "./SectionHeading";
import { useToast } from "./Toast";
import {
  FiTerminal,
  FiServer,
  FiCpu,
  FiDatabase,
  FiCheckCircle,
  FiCopy,
  FiMapPin,
  FiActivity,
  FiShield,
  FiZap,
} from "react-icons/fi";

export default function About() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const manifestCode = `// developer.config.ts
export const Deepak = {
  name: "${Bio.name}",
  role: "Full Stack Developer",
  location: "${Bio.location}",
  status: "Available for Full-Time & Contract Roles",
  currentWork: "MOYO — 170+ Bookable Services",
  coreStack: ["React", "Next.js", "NestJS", "PostgreSQL", "Docker", "AWS", "Redis"],
};`;

  const copyManifest = () => {
    navigator.clipboard.writeText(manifestCode);
    setCopied(true);
    showToast("Engineering manifest copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="about" className="py-12 md:py-16 px-6 md:px-10 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="About Me"
          title="I build full-stack web apps end to end."
        />

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {/* Bento Card 1: Terminal Manifest (hidden on mobile <768px) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="hidden md:flex lg:col-span-4 rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden font-mono text-xs flex-col"
          >
            {/* Terminal Header (only macOS window frame in portfolio) */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-900 border-b border-slate-800">
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F0605C] shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F0BB4D] shrink-0" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shrink-0" />
                <span className="ml-3 text-slate-300 text-[11px] truncate">
                  deepak@production: ~/manifest.ts
                </span>
              </div>
              <button
                onClick={copyManifest}
                className="min-h-[32px] flex items-center gap-1 font-sans text-xs text-slate-300 hover:text-signal transition-colors px-2.5 py-1 rounded bg-base border border-slate-800 shrink-0"
                title="Copy manifest"
              >
                <FiCopy className="w-3 h-3" />
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            {/* Terminal Body */}
            <div className="p-5 text-ink/90 leading-relaxed space-y-2 flex-1 overflow-x-auto text-[11px] sm:text-xs">
              <p className="text-muted/70">// developer profile</p>
              <p>
                <span className="text-emerald">const</span>{" "}
                <span className="text-signal">developer</span> = &#123;
              </p>
              <p className="pl-4">
                <span className="text-signal-light">name</span>:{" "}
                <span className="text-emerald">"{Bio.name}"</span>,
              </p>
              <p className="pl-4">
                <span className="text-signal-light">roles</span>: [
                <span className="text-emerald">"Full Stack Developer"</span>,{" "}
                <span className="text-emerald">"Backend Developer"</span>,{" "}
                <span className="text-emerald">"Cloud & CI/CD"</span>],
              </p>
              <p className="pl-4">
                <span className="text-signal-light">location</span>:{" "}
                <span className="text-emerald">"{Bio.location}"</span>,
              </p>
              <p className="pl-4">
                <span className="text-signal-light">current_work</span>: &#123;
              </p>
              <p className="pl-8 text-signal">
                project: <span className="text-emerald">"MOYO"</span>,
              </p>
              <p className="pl-8">
                bookable_services: <span className="text-signal font-bold">170</span>,
              </p>
              <p className="pl-8">
                microservices: <span className="text-signal font-bold">3</span>,
              </p>
              <p className="pl-8">
                operations: <span className="text-emerald">"Admin Panel &amp; CRM"</span>,
              </p>
              <p className="pl-8">
                cloud: <span className="text-emerald">"AWS EC2 + Docker"</span>,
              </p>
              <p className="pl-4">&#125;,</p>
              <p>&#125;;</p>
              <p className="pt-2 text-muted flex items-center gap-1.5">
                <span className="text-signal">$</span>
                <span className="text-ink">echo &quot;Open to full-time &amp; contract roles&quot;</span>
                <span className="w-1.5 h-3 bg-signal inline-block animate-blink ml-1" />
              </p>
            </div>
          </motion.div>

          {/* Bento Card 2: Production Spotlight (MOYO) (2 cols on lg) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-2 rounded-2xl p-6 flex flex-col justify-between border border-slate-800 bg-slate-900/60"
          >
            <div>
              <p className="text-[13px] font-medium text-signal mb-2">
                Current Focus
              </p>
              <h3 className="font-display text-2xl font-bold text-white">
                MOYO
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mt-2.5">
                Developed the customer portal, operations <strong className="text-white font-medium">Admin Panel &amp; CRM</strong>, and booking APIs for 170+ bookable services in Noida.
              </p>
            </div>

            <div className="pt-5 border-t border-slate-800 mt-5 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Bookable Services:</span>
                <span className="text-signal font-semibold">170+</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Operations:</span>
                <span className="text-white font-medium">Admin Panel &amp; CRM</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Backend:</span>
                <span className="text-white font-medium">3 Microservices</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Cloud Provider:</span>
                <span className="text-white font-medium">AWS ap-south-1</span>
              </div>
            </div>
          </motion.div>

          {/* Bento Card 3: Core Engineering (2 cols on lg) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-2 rounded-2xl p-6 flex flex-col justify-between bg-slate-900/60 border border-slate-800 hover:border-signal/50 transition-colors"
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

          {/* Bento Card 4: DevOps & Cloud Automation (2 cols on lg) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 rounded-2xl p-6 flex flex-col justify-between bg-slate-900/60 border border-slate-800 hover:border-signal/50 transition-colors"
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

          {/* Bento Card 5: Database Design (2 cols on lg) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1, margin: "-50px" }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="lg:col-span-2 rounded-2xl p-6 flex flex-col justify-between bg-slate-900/60 border border-slate-800 hover:border-signal/50 transition-colors"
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
