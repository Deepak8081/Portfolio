import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { Bio, stats } from "../data/data";
import {
  GithubIcon,
  LinkedinIcon,
  WhatsappIcon,
  ArrowRightIcon,
} from "./Icons";
import { BlurFade } from "./ui/blur-fade";
import { NumberTicker } from "./ui/number-ticker";
import { useToast } from "./Toast";
import { FiCopy, FiCheckCircle, FiMapPin } from "react-icons/fi";
import { SiDocker, SiPostgresql, SiNestjs, SiNodedotjs } from "react-icons/si";
import { FaAws } from "react-icons/fa6";

const pipelineStages = [
  { name: "Code", cmd: "git push origin main" },
  { name: "Build", cmd: "docker build" },
  { name: "Test", cmd: "jest" },
  { name: "Deploy", cmd: "GitHub Actions → AWS EC2" },
  { name: "Healthcheck", cmd: "GET /health" },
];

// How MOYO ships: a static deploy-flow diagram with a one-time check-in animation
function EngineeringCockpit() {
  const shouldReduceMotion = useReducedMotion();
  const [completedCount, setCompletedCount] = useState(
    shouldReduceMotion ? pipelineStages.length : 0
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setCompletedCount(pipelineStages.length);
      return;
    }
    const timers = pipelineStages.map((_, idx) =>
      setTimeout(() => setCompletedCount(idx + 1), 300 + idx * 280)
    );
    return () => timers.forEach(clearTimeout);
  }, [shouldReduceMotion]);

  const stack = [
    { Icon: SiNodedotjs, label: "Node.js" },
    { Icon: SiNestjs, label: "NestJS" },
    { Icon: SiPostgresql, label: "PostgreSQL" },
    { Icon: SiDocker, label: "Docker" },
    { Icon: FaAws, label: "AWS" },
  ];

  return (
    <div className="relative w-full max-w-lg mx-auto">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md overflow-hidden text-xs">
        <div className="flex items-center justify-between gap-2 px-4 py-3 bg-slate-900/70 border-b border-white/10">
          <span className="text-sm font-medium text-white">How MOYO ships</span>
          <span className="text-[11px] text-slate-400">Docker · GitHub Actions · AWS</span>
        </div>

        <div className="p-4">
          <ol className="space-y-2">
            {pipelineStages.map((st, idx) => {
              const isDone = idx < completedCount;
              return (
                <li
                  key={st.name}
                  className="flex items-center gap-3 p-2.5 rounded-xl border border-white/[0.07] bg-base/40"
                >
                  <span className="w-6 h-6 rounded-full flex items-center justify-center bg-base border border-slate-800 shrink-0 text-[10px] text-slate-400">
                    {isDone ? (
                      <motion.span
                        initial={shouldReduceMotion ? false : { scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex"
                      >
                        <FiCheckCircle className="w-3.5 h-3.5 text-signal" />
                      </motion.span>
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <span className="text-white font-medium w-24 shrink-0">{st.name}</span>
                  <span className="text-[11px] text-slate-400 font-mono truncate">
                    {st.cmd}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className="pt-3 mt-3 border-t border-white/[0.06]">
            <div className="flex flex-wrap gap-1.5 text-slate-200 font-mono text-[10px]">
              {stack.map(({ Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1 bg-base/80 px-2 py-1.5 rounded-lg border border-slate-800 whitespace-nowrap"
                >
                  <Icon className="w-3 h-3 text-signal shrink-0" /> {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const line1Words = [
  { text: "Hi,", highlight: false },
  { text: "I'm", highlight: false },
  { text: "Deepak", highlight: true },
];
const line2Words = ["Full", "Stack", "Developer"];

export default function Hero() {
  const { showToast } = useToast();
  const shouldReduceMotion = useReducedMotion();
  const [canHoverDesktop, setCanHoverDesktop] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const lightX = useSpring(rawX, { stiffness: 70, damping: 24, mass: 0.8 });
  const lightY = useSpring(rawY, { stiffness: 70, damping: 24, mass: 0.8 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setCanHoverDesktop(mq.matches && window.innerWidth >= 768);
    update();
    mq.addEventListener("change", update);
    window.addEventListener("resize", update);
    return () => {
      mq.removeEventListener("change", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const handleHeroMouseMove = (e) => {
    if (!canHoverDesktop || shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 80;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 80;
    rawX.set(Math.max(-40, Math.min(40, nx)));
    rawY.set(Math.max(-40, Math.min(40, ny)));
  };

  const handleHeroMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handleCopyEmail = () => {
    try {
      navigator.clipboard?.writeText(Bio.email)?.catch?.(() => {});
    } catch {}
    showToast("Copied " + Bio.email + " to clipboard!");
  };

  return (
    <section
      id="top"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative pt-24 pb-8 md:pt-24 md:pb-10 px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12 items-center relative">
        {/* Left Column: Bio & Core Pitch (7 cols) */}
        <div className="lg:col-span-7">
          {/* Status Badge */}
          <BlurFade delay={0} offset={10} duration={0.5} blur="6px">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald border border-emerald/30 bg-emerald/10 px-3.5 py-1.5 rounded-full mb-4 max-w-full">
              <span className="w-2 h-2 rounded-full bg-emerald shrink-0" />
              <span className="truncate">
                Available for Full Stack Developer Roles
              </span>
            </div>
          </BlurFade>

          {/* Heading: BlurFade per word, delay step 0.06, blur 6px */}
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] break-words">
            <span className="inline-flex flex-wrap gap-x-[0.25em]">
              {line1Words.map((w, idx) => (
                <BlurFade
                  key={w.text}
                  delay={idx * 0.06}
                  offset={10}
                  duration={0.5}
                  blur="6px"
                  className="inline-block"
                >
                  <span className={w.highlight ? "text-signal" : undefined}>
                    {w.text}
                  </span>
                </BlurFade>
              ))}
            </span>
            <span className="flex flex-wrap gap-x-[0.25em] text-2xl sm:text-4xl lg:text-5xl text-slate-100 mt-1 font-bold break-words">
              {line2Words.map((w, idx) => (
                <BlurFade
                  key={w}
                  delay={(line1Words.length + idx) * 0.06}
                  offset={10}
                  duration={0.5}
                  blur="6px"
                  className="inline-block"
                >
                  <span>{w}</span>
                </BlurFade>
              ))}
            </span>
          </h1>

          {/* Tech line */}
          <BlurFade direction="up" offset={12} delay={0.35} duration={0.5} blur="6px">
            <p className="text-base sm:text-lg text-slate-300 font-medium mt-2.5">
              React · Next.js · Node.js · NestJS · PostgreSQL · AWS
            </p>
          </BlurFade>

          {/* Location */}
          <BlurFade direction="up" offset={12} delay={0.43} duration={0.5} blur="6px">
            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <FiMapPin className="w-3.5 h-3.5 text-signal" />
                <span>{Bio.location}</span>
              </span>
            </div>
          </BlurFade>

          {/* Bio Description */}
          <BlurFade direction="up" offset={12} delay={0.51} duration={0.5} blur="6px">
            <p className="text-slate-300 mt-4 max-w-xl text-base leading-relaxed">
              Full Stack Developer with{" "}
              <strong className="text-white font-semibold">
                1.5+ years of production experience
              </strong>{" "}
              building web apps with React, Next.js, Node.js, NestJS, PostgreSQL,
              Docker, and AWS. Currently building MOYO, a hyper-local services
              platform in Noida: customer app, Operations Admin Panel / CRM,
              booking APIs, and backend microservices.
            </p>
          </BlurFade>

          {/* High-Impact Action CTAs */}
          <BlurFade direction="up" offset={12} delay={0.59} duration={0.5} blur="6px">
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 mt-6">
              <a
                href="#projects"
                className="group relative overflow-hidden w-full sm:w-auto min-h-[40px] justify-center inline-flex items-center gap-2 bg-signal text-base text-xs uppercase tracking-wider font-semibold px-6 py-2.5 rounded-full hover:bg-signal-light transition-colors duration-200"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/15 to-transparent"
                />
                <span className="relative z-10">Explore Projects</span>
                <ArrowRightIcon className="relative z-10 w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1" />
              </a>

              <a
                href={Bio.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[40px] justify-center inline-flex items-center gap-2 border border-slate-800 hover:border-signal/50 bg-slate-900/60 text-slate-200 hover:text-signal text-xs uppercase tracking-wider font-medium px-5 py-2.5 rounded-full transition-colors duration-200"
              >
                <WhatsappIcon className="w-4 h-4 text-signal" />
                <span>WhatsApp Chat</span>
              </a>

              <button
                onClick={handleCopyEmail}
                className="hidden sm:inline-flex w-auto min-h-[40px] justify-center items-center gap-2 border border-slate-800 hover:border-signal/50 bg-slate-900/60 text-slate-300 hover:text-white text-xs uppercase tracking-wider font-medium px-4 py-2.5 rounded-full transition-colors duration-200"
                title="Copy email to clipboard"
              >
                <FiCopy className="w-3.5 h-3.5 text-signal" />
                <span>Copy Email</span>
              </button>
            </div>
          </BlurFade>

          {/* Social Links Bar */}
          <BlurFade direction="up" offset={12} delay={0.67} duration={0.5} blur="6px">
            <div className="flex items-center gap-3 mt-5 text-slate-200">
              <span className="text-xs text-slate-300 font-medium">
                Profiles:
              </span>
              <a
                href={Bio.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center hover:text-signal transition-colors duration-200 rounded-lg hover:bg-slate-900"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={Bio.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center hover:text-signal transition-colors duration-200 rounded-lg hover:bg-slate-900"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email"
                title="Copy email"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center hover:text-signal transition-colors duration-200 rounded-lg hover:bg-slate-900"
              >
                <FiCopy className="w-5 h-5" />
              </button>
              <a
                href={Bio.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center hover:text-signal transition-colors duration-200 rounded-lg hover:bg-slate-900"
              >
                <WhatsappIcon className="w-5 h-5" />
              </a>
            </div>
          </BlurFade>
        </div>

        {/* Right Column: DevOps Cockpit & Pipeline (hidden on mobile <768px) */}
        <div className="hidden md:block lg:col-span-5 relative">
          {/* Very soft cyan radial light (6-8% opacity) following mouse slowly inside hero, desktop only */}
          {canHoverDesktop && !shouldReduceMotion && (
            <motion.div
              aria-hidden="true"
              style={{
                x: lightX,
                y: lightY,
                background:
                  "radial-gradient(circle, rgba(6, 182, 212, 0.07) 0%, rgba(6, 182, 212, 0) 70%)",
              }}
              className="pointer-events-none absolute -inset-12 -z-10 rounded-full"
            />
          )}
          <BlurFade direction="up" offset={14} delay={0.25} duration={0.5} blur="6px">
            <EngineeringCockpit />
          </BlurFade>
        </div>
      </div>

      {/* Metrics & Key Numbers Bento Row */}
      <BlurFade inView direction="up" offset={14} duration={0.5} blur="6px">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-slate-800">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-3.5 sm:p-4 text-center hover:border-signal/50 transition-colors duration-200"
            >
              <p className="font-display text-2xl md:text-3xl text-white font-bold">
                <NumberTicker
                  value={s.number}
                  decimalPlaces={s.decimals}
                  className="text-white"
                />
                {s.suffix && <span>{s.suffix}</span>}
              </p>
              <p className="text-xs text-slate-300 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </BlurFade>
    </section>
  );
}
