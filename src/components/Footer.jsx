import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Bio } from "../data/data";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./Icons";
import { BlurFade } from "./ui/blur-fade";
import { useToast } from "./Toast";
import { FiMail, FiCopy, FiCheck, FiArrowUp } from "react-icons/fi";

const headingWords = [
  { text: "Let's", highlight: false },
  { text: "build", highlight: false },
  { text: "something", highlight: false },
  { text: "useful.", highlight: true },
];

export default function Footer() {
  const { showToast } = useToast();
  const [emailCopied, setEmailCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const copyEmail = () => {
    try {
      navigator.clipboard?.writeText(Bio.email)?.catch?.(() => {});
    } catch {}
    setEmailCopied(true);
    showToast("Email " + Bio.email + " copied to clipboard!");
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const copyPhone = () => {
    try {
      navigator.clipboard?.writeText(Bio.phone)?.catch?.(() => {});
    } catch {}
    showToast("Phone " + Bio.phone + " copied to clipboard!");
  };

  return (
    <footer
      id="contact"
      className="pt-12 md:pt-16 pb-10 px-4 sm:px-6 md:px-10 border-t border-slate-800 relative overflow-hidden bg-surface/20"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Eyebrow & Status */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald bg-emerald/10 border border-emerald/30 px-3.5 py-1.5 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-emerald" />
            Open to Work · Available Now
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight flex flex-wrap justify-center gap-x-[0.25em]">
            {headingWords.map((w, idx) => (
              <BlurFade
                key={w.text}
                inView
                direction="up"
                offset={10}
                delay={idx * 0.06}
                duration={0.5}
                blur="6px"
                className="inline-block"
              >
                <span className={w.highlight ? "text-signal" : undefined}>
                  {w.text}
                </span>
              </BlurFade>
            ))}
          </h2>

          <p className="text-slate-300 mt-3 max-w-2xl mx-auto text-base leading-relaxed">
            Currently open to full-stack developer roles, backend &amp; API
            development, and product-focused engineering teams.
          </p>
        </div>

        {/* Direct Contact Row (Email, WhatsApp, LinkedIn) */}
        <BlurFade
          inView
          direction="up"
          offset={12}
          duration={0.5}
          blur="6px"
          className="rounded-2xl p-4 sm:p-6 border border-slate-800 bg-slate-900/60 mb-10"
        >
          <div className="grid sm:grid-cols-3 gap-4">
            {/* Email Box */}
            <div className="p-4 sm:p-5 rounded-xl bg-base/80 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-xs text-slate-300 flex items-center gap-1.5 mb-1">
                  <FiMail className="w-3.5 h-3.5 text-signal" /> Direct Email
                </span>
                <p className="text-xs text-white truncate font-medium">
                  {Bio.email}
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-800">
                <a
                  href={Bio.emailHref}
                  className="flex-1 min-h-[40px] inline-flex items-center justify-center rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-medium text-signal border border-slate-800 transition-colors duration-200"
                >
                  Send Email
                </a>
                <button
                  onClick={copyEmail}
                  className="min-h-[40px] px-3 inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-medium text-slate-300 hover:text-signal border border-slate-800 transition-colors duration-200"
                  title="Copy email"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    {emailCopied ? (
                      <motion.span
                        key="copied"
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, scale: 0.7 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          shouldReduceMotion
                            ? undefined
                            : { opacity: 0, scale: 0.7 }
                        }
                        transition={{ duration: 0.18 }}
                        className="inline-flex items-center gap-1 text-emerald"
                      >
                        <span>Copied</span>
                        <FiCheck className="w-3.5 h-3.5" />
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, scale: 0.85 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={
                          shouldReduceMotion
                            ? undefined
                            : { opacity: 0, scale: 0.85 }
                        }
                        transition={{ duration: 0.15 }}
                        className="inline-flex items-center justify-center"
                      >
                        <FiCopy className="w-3.5 h-3.5" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            </div>

            {/* WhatsApp Box */}
            <div className="p-4 sm:p-5 rounded-xl bg-base/80 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-xs text-slate-300 flex items-center gap-1.5 mb-1">
                  <WhatsappIcon className="w-3.5 h-3.5 text-signal" /> WhatsApp
                </span>
                <p className="text-xs text-white font-medium">{Bio.phone}</p>
              </div>
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-800">
                <a
                  href={Bio.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[40px] inline-flex items-center justify-center rounded-lg bg-signal/15 hover:bg-signal/25 text-xs font-medium text-signal border border-signal/30 transition-colors duration-200"
                >
                  Message Now
                </a>
                <button
                  onClick={copyPhone}
                  className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-signal border border-slate-800 transition-colors duration-200"
                  title="Copy phone"
                >
                  <FiCopy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* LinkedIn & GitHub Box */}
            <div className="p-4 sm:p-5 rounded-xl bg-base/80 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="text-xs text-slate-300 flex items-center gap-1.5 mb-1">
                  <LinkedinIcon className="w-3.5 h-3.5 text-signal" />{" "}
                  Professional Profiles
                </span>
                <p className="text-xs text-white font-medium">
                  LinkedIn &amp; GitHub
                </p>
              </div>
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-800">
                <a
                  href={Bio.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[40px] inline-flex items-center justify-center rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-medium text-slate-200 hover:text-signal border border-slate-800 transition-all duration-200 hover:-translate-y-0.5"
                >
                  LinkedIn Profile
                </a>
                <a
                  href={Bio.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-signal border border-slate-800 transition-all duration-200 hover:-translate-y-0.5"
                  title="GitHub"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </BlurFade>

        {/* Bottom Footer Bar */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 {Bio.name}. Built with React, Vite, and Tailwind CSS.</p>
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-400">
              Noida, India · Remote &amp; Onsite
            </span>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="min-h-[40px] inline-flex items-center gap-1 hover:text-signal transition-colors duration-200"
            >
              Back to top <FiArrowUp className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
