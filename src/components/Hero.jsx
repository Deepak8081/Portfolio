import { useState } from "react";
import { motion } from "framer-motion";
import { Bio, stats } from "../data/data";
import { GithubIcon, LinkedinIcon, InstaIcon, WhatsappIcon, ArrowRightIcon } from "./Icons";
import Counter from "./Counter";
import Magnetic from "./Magnetic";
import { useToast } from "./Toast";
import {
  FiCopy,
  FiTerminal,
  FiCpu,
  FiCheckCircle,
  FiMapPin,
} from "react-icons/fi";
import { SiDocker, SiPostgresql, SiNestjs, SiNodedotjs } from "react-icons/si";
import { FaAws } from "react-icons/fa6";

// Interactive Engineering Cockpit: Demo Pipeline & Interactive Terminal
function EngineeringCockpit() {
  const [activeTab, setActiveTab] = useState("pipeline"); // "pipeline" | "terminal"
  const [terminalOutput, setTerminalOutput] = useState([
    { cmd: "whoami", res: "Deepak — Full Stack Developer @ MOYO (Core Platforms & Operations CRM)" },
    { cmd: "stack --summary", res: "React, Next.js, NestJS, PostgreSQL, Docker, AWS, Redis" },
  ]);
  const [inputVal, setInputVal] = useState("");

  const pipelineStages = [
    { name: "Code", cmd: "git push origin main", metric: "0.3s" },
    { name: "Build", cmd: "docker build -t moyo:latest", metric: "1.4s" },
    { name: "Test", cmd: "jest && audit-ci --high", metric: "0.8s" },
    { name: "Deploy", cmd: "github actions → aws ec2", metric: "1.9s" },
    { name: "Healthcheck", cmd: "curl -f /health", metric: "200 OK" },
  ];

  const handleCommand = (cmdStr) => {
    const trimmed = cmdStr.trim().toLowerCase();
    let res = "";

    if (trimmed === "help") {
      res = "Available commands: whoami, stack, moyo, contact, clear";
    } else if (trimmed === "whoami") {
      res = "Deepak — Full Stack Developer based in Noida, IN.";
    } else if (trimmed.includes("stack")) {
      res = "Frontend: React, Next.js | Backend: NestJS, Express.js | DB: PostgreSQL, MongoDB | Cloud: AWS, Docker";
    } else if (trimmed.includes("moyo")) {
      res = "MOYO: 170+ bookable hyper-local services, Operations Admin Panel & CRM, 3 microservices on AWS EC2.";
    } else if (trimmed.includes("contact")) {
      res = "Email: deepakraj9454979020@gmail.com | Phone: +91 8081590646";
    } else if (trimmed === "clear") {
      setTerminalOutput([]);
      setInputVal("");
      return;
    } else {
      res = `Command '${trimmed}' executed successfully. Type 'help' for options.`;
    }

    setTerminalOutput((prev) => [...prev, { cmd: cmdStr, res }]);
    setInputVal("");
  };

  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Main Cockpit Frame */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden text-xs">
        {/* Header Tabs Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900 border-b border-slate-800">
          <span className="text-xs font-medium text-slate-300 truncate">
            Demo pipeline
          </span>

          <div className="flex items-center gap-1 bg-base p-1 rounded-lg border border-slate-800 shrink-0">
            <button
              onClick={() => setActiveTab("pipeline")}
              className={`px-2.5 py-1 rounded text-[11px] transition-colors flex items-center gap-1.5 ${
                activeTab === "pipeline"
                  ? "bg-signal/20 text-signal font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <FiCpu className="w-3 h-3" />
              Pipeline
            </button>
            <button
              onClick={() => setActiveTab("terminal")}
              className={`px-2.5 py-1 rounded text-[11px] transition-colors flex items-center gap-1.5 ${
                activeTab === "terminal"
                  ? "bg-signal/20 text-signal font-semibold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <FiTerminal className="w-3 h-3" />
              Terminal
            </button>
          </div>
        </div>

        {/* Demo Pipeline Status Banner */}
        <div className="px-4 py-2 bg-base/50 border-b border-slate-800 flex items-center justify-between gap-2 text-[11px] text-slate-400">
          <span>AWS ap-south-1</span>
          <span>Docker + GitHub Actions</span>
        </div>

        {/* Tab 1: Pipeline */}
        {activeTab === "pipeline" && (
          <div className="p-4 space-y-2.5">
            <div className="space-y-2">
              {pipelineStages.map((st) => (
                <div
                  key={st.name}
                  className="flex items-center justify-between gap-2 p-2 rounded-xl border border-slate-800 bg-base/40"
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center bg-base border border-slate-800 shrink-0">
                      <FiCheckCircle className="w-3 h-3 text-signal" />
                    </div>
                    <div className="min-w-0 flex flex-wrap items-center gap-x-2">
                      <span className="text-white font-medium">{st.name}</span>
                      <span className="text-[10px] text-slate-400 font-mono truncate">
                        {st.cmd}
                      </span>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-signal shrink-0">
                    {st.metric}
                  </span>
                </div>
              ))}
            </div>

            {/* Tech Stack Badges (single row) */}
            <div className="pt-3 border-t border-slate-800 space-y-2 text-slate-400 text-[11px]">
              <span className="block">Architecture:</span>
              <div className="grid grid-cols-5 gap-1.5 text-slate-200 font-mono text-[10px]">
                <span className="inline-flex items-center justify-center gap-1 bg-base px-1.5 py-1.5 rounded-lg border border-slate-800 whitespace-nowrap">
                  <SiNodedotjs className="w-3 h-3 text-signal shrink-0" /> Node.js
                </span>
                <span className="inline-flex items-center justify-center gap-1 bg-base px-1.5 py-1.5 rounded-lg border border-slate-800 whitespace-nowrap">
                  <SiNestjs className="w-3 h-3 text-signal shrink-0" /> NestJS
                </span>
                <span className="inline-flex items-center justify-center gap-1 bg-base px-1.5 py-1.5 rounded-lg border border-slate-800 whitespace-nowrap">
                  <SiPostgresql className="w-3 h-3 text-signal shrink-0" /> PostgreSQL
                </span>
                <span className="inline-flex items-center justify-center gap-1 bg-base px-1.5 py-1.5 rounded-lg border border-slate-800 whitespace-nowrap">
                  <SiDocker className="w-3 h-3 text-signal shrink-0" /> Docker
                </span>
                <span className="inline-flex items-center justify-center gap-1 bg-base px-1.5 py-1.5 rounded-lg border border-slate-800 whitespace-nowrap">
                  <FaAws className="w-3 h-3 text-signal shrink-0" /> AWS
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Interactive Terminal */}
        {activeTab === "terminal" && (
          <div className="p-4 space-y-3 min-h-[300px] flex flex-col justify-between">
            <div className="space-y-2 max-h-[220px] overflow-y-auto">
              <p className="text-muted text-[11px]">
                Welcome to Deepak's Interactive CLI v2.4. Type a command or click shortcuts below.
              </p>
              {terminalOutput.map((item, idx) => (
                <div key={idx} className="space-y-1">
                  <p className="text-signal flex items-center gap-1.5">
                    <span>$</span>
                    <span className="text-ink">{item.cmd}</span>
                  </p>
                  <p className="text-muted pl-3 border-l border-line text-[11px] leading-relaxed">
                    {item.res}
                  </p>
                </div>
              ))}
            </div>

            <div>
              {/* Quick Prompt Suggestions */}
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {["whoami", "stack", "moyo", "contact", "clear"].map((c) => (
                  <button
                    key={c}
                    onClick={() => handleCommand(c)}
                    className="px-2 py-0.5 bg-surface2 hover:bg-signal/20 hover:text-signal text-muted rounded text-[10px] border border-line transition-colors"
                  >
                    ${c}
                  </button>
                ))}
              </div>

              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (inputVal.trim()) handleCommand(inputVal);
                }}
                className="flex items-center gap-2 bg-base p-2 rounded-xl border border-line"
              >
                <span className="text-signal font-bold">$</span>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="type 'help', 'stack', or 'moyo'..."
                  className="bg-transparent flex-1 text-ink focus:outline-none text-xs font-mono placeholder:text-muted/50"
                />
                <button
                  type="submit"
                  className="text-signal text-[11px] px-2 py-0.5 rounded bg-signal/15 hover:bg-signal/25"
                >
                  Enter
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Hero() {
  const { showToast } = useToast();

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(Bio.email);
    showToast("Copied " + Bio.email + " to clipboard!");
  };

  return (
    <section
      id="top"
      className="relative pt-24 pb-8 md:pt-24 md:pb-10 px-6 md:px-10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-8 lg:gap-12 items-center relative">
        {/* Left Column: Bio & Core Pitch (7 cols) */}
        <div className="lg:col-span-7">
          {/* Status Badge (Emerald only for available status) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 text-xs font-medium text-emerald border border-emerald/30 bg-emerald/10 px-3.5 py-1.5 rounded-full mb-4 max-w-full"
          >
            <span className="w-2 h-2 rounded-full bg-emerald shrink-0" />
            <span className="truncate">Available for Full Stack Developer Roles</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] break-words"
          >
            Hi, I&apos;m <span className="text-signal">Deepak</span>
            <span className="block text-2xl sm:text-4xl lg:text-5xl text-slate-100 mt-1 font-bold break-words">
              Full Stack Developer
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base sm:text-lg text-slate-300 font-medium mt-2.5"
          >
            React · Next.js · NestJS · PostgreSQL · AWS
          </motion.p>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex flex-wrap items-center gap-3 mt-3 text-xs text-slate-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <FiMapPin className="w-3.5 h-3.5 text-signal" />
              <span>{Bio.location}</span>
            </span>
          </motion.div>

          {/* Bio Description: plain text, max one bold phrase, no inline pill */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-slate-300 mt-4 max-w-xl text-base leading-relaxed"
          >
            Full Stack Developer with{" "}
            <strong className="text-white font-semibold">
              1.5+ years of production experience
            </strong>{" "}
            building web apps with React, Next.js, NestJS, PostgreSQL, Docker, and AWS. Currently developing MOYO, a hyper-local platform with 170+ bookable services in Noida.
          </motion.p>

          {/* High-Impact Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 mt-6"
          >
            <Magnetic
              href="#projects"
              className="w-full sm:w-auto min-h-[40px] justify-center inline-flex items-center gap-2 bg-signal text-base text-xs uppercase tracking-wider font-semibold px-6 py-2.5 rounded-full hover:bg-signal-light transition-colors"
            >
              <span>Explore Projects</span>
              <ArrowRightIcon className="w-3.5 h-3.5" />
            </Magnetic>

            <Magnetic
              href={Bio.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[40px] justify-center inline-flex items-center gap-2 border border-slate-800 hover:border-signal/50 bg-slate-900/60 text-slate-200 hover:text-signal text-xs uppercase tracking-wider font-medium px-5 py-2.5 rounded-full transition-colors"
            >
              <WhatsappIcon className="w-4 h-4 text-signal" />
              <span>WhatsApp Chat</span>
            </Magnetic>

            <button
              onClick={handleCopyEmail}
              className="w-full sm:w-auto min-h-[40px] justify-center inline-flex items-center gap-2 border border-slate-800 hover:border-signal/50 bg-slate-900/60 text-slate-300 hover:text-white text-xs uppercase tracking-wider font-medium px-4 py-2.5 rounded-full transition-colors"
              title="Copy email to clipboard"
            >
              <FiCopy className="w-3.5 h-3.5 text-signal" />
              <span>Copy Email</span>
            </button>
          </motion.div>

          {/* Social Links Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-3 mt-5 text-slate-200"
          >
            <span className="text-xs text-slate-300 font-medium">Profiles:</span>
            <a
              href={Bio.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center hover:text-signal transition-colors rounded-lg hover:bg-slate-900"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href={Bio.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center hover:text-signal transition-colors rounded-lg hover:bg-slate-900"
            >
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a
              href={Bio.insta}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center hover:text-signal transition-colors rounded-lg hover:bg-slate-900"
            >
              <InstaIcon className="w-5 h-5" />
            </a>
            <a
              href={Bio.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center hover:text-signal transition-colors rounded-lg hover:bg-slate-900"
            >
              <WhatsappIcon className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        {/* Right Column: DevOps Cockpit & Pipeline (hidden on mobile <768px) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="hidden md:block lg:col-span-5"
        >
          <EngineeringCockpit />
        </motion.div>
      </div>

      {/* Metrics & Key Numbers Bento Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-8 pt-6 border-t border-slate-800"
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-slate-900/60 border border-slate-800 rounded-2xl p-3.5 sm:p-4 text-center hover:border-signal/50 transition-colors"
          >
            <p className="font-display text-2xl md:text-3xl text-white font-bold">
              <Counter
                value={s.number}
                decimals={s.decimals}
                suffix={s.suffix}
              />
            </p>
            <p className="text-xs text-slate-300 mt-1">
              {s.label}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
