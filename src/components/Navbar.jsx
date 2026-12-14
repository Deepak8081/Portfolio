import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRightIcon } from "./Icons";
import { Bio } from "../data/data";
import { useToast } from "./Toast";
import { FiMail } from "react-icons/fi";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [open, setOpen] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 160) {
        setActiveSection("");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = links.map((l) => l.href.substring(1));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const visibleMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleMap.set(entry.target.id, {
            isIntersecting: entry.isIntersecting,
            ratio: entry.intersectionRatio,
            top: entry.boundingClientRect.top,
          });
        });

        if (window.scrollY < 160) {
          setActiveSection("");
          return;
        }

        const visible = Array.from(visibleMap.entries())
          .filter(([, val]) => val.isIntersecting)
          .sort((a, b) => Math.abs(a[1].top - 100) - Math.abs(b[1].top - 100));

        if (visible.length > 0) {
          setActiveSection(visible[0][0]);
        }
      },
      {
        rootMargin: "-88px 0px -45% 0px",
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, href) => {
    const id = href.replace("#", "");
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
      setOpen(false);
    }
  };

  const handleCopyEmail = () => {
    try {
      navigator.clipboard?.writeText(Bio.email)?.catch?.(() => {});
    } catch {}
    showToast("Copied " + Bio.email + " to clipboard!");
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 md:px-8 py-3 pointer-events-none bg-transparent border-0 shadow-none">
      <nav
        className={`pointer-events-auto max-w-6xl mx-auto rounded-2xl transition-all duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] flex items-center justify-between px-5 md:px-7 h-14 md:h-16 border ${
          scrolled
            ? "bg-[rgba(3,7,18,0.6)] backdrop-blur-[12px] border-white/[0.08]"
            : "bg-transparent border-transparent"
        }`}
      >
        {/* Brand */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group flex items-center gap-2.5 text-sm tracking-tight text-white"
        >
          <span className="w-8 h-8 rounded-lg bg-base border border-slate-800 group-hover:border-signal/60 flex items-center justify-center font-display font-bold text-signal text-base transition-colors duration-200">
            D
          </span>
          <span className="font-display font-semibold tracking-tight">
            deepak<span className="text-signal">.dev</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-2 text-xs font-medium text-slate-300 bg-base/70 border border-slate-800 rounded-full px-3 py-1">
          {links.map((l) => {
            const isActive = activeSection === l.href.substring(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => handleNavClick(e, l.href)}
                  className={`px-3 py-1.5 rounded-full transition-colors duration-200 relative inline-block ${
                    isActive
                      ? "text-signal font-semibold"
                      : "hover:text-white text-slate-300"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-signal/15 border border-signal/40 rounded-full -z-10"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 md:gap-3">
          {/* Quick Copy Email Button */}
          <button
            onClick={handleCopyEmail}
            title="Copy email to clipboard"
            className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-signal border border-slate-800 hover:border-signal/40 bg-base/70 px-3.5 py-2 rounded-full transition-colors duration-200"
          >
            <FiMail className="w-3.5 h-3.5 text-signal" />
            <span className="hidden lg:inline">Copy Email</span>
          </button>

          {/* Resume CTA */}
          <a
            href={Bio.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="group min-h-[40px] inline-flex items-center gap-1.5 text-xs uppercase tracking-wider bg-signal text-base font-semibold px-4 py-2 rounded-full hover:bg-signal-light transition-colors duration-200"
          >
            <span>Resume</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[2px] group-hover:-translate-y-[2px]" />
          </a>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden text-ink w-10 h-10 flex flex-col items-center justify-center gap-1.5 bg-base border border-slate-800 rounded-xl"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-4 bg-ink transition-transform duration-200 ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-4 bg-ink transition-opacity duration-200 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-4 bg-ink transition-transform duration-200 ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto md:hidden overflow-hidden mt-2 rounded-2xl border border-slate-800 bg-slate-900/95 backdrop-blur-md"
          >
            <ul className="flex flex-col p-4 gap-1.5 text-sm font-medium text-slate-100">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => handleNavClick(e, l.href)}
                    className="min-h-[44px] flex items-center px-3 rounded-lg text-slate-100 hover:bg-slate-800 hover:text-signal transition-colors duration-200"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 mt-1 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => {
                    handleCopyEmail();
                    setOpen(false);
                  }}
                  className="min-h-[44px] w-full inline-flex items-center gap-2 px-3 rounded-lg text-xs text-slate-200 hover:bg-slate-800 hover:text-signal"
                >
                  <FiMail className="w-4 h-4 text-signal" />
                  Copy: {Bio.email}
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
