import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "../data/data";
import SectionHeading from "./SectionHeading";
import { GithubIcon, ExternalIcon } from "./Icons";
import { FiX, FiCheck, FiChevronDown } from "react-icons/fi";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showOtherProjects, setShowOtherProjects] = useState(false);

  const moyoProject = projects.find((p) => p.id === 0);
  const featuredGridProjects = projects.filter((p) => p.id !== 0 && p.featured);
  const archivedProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-12 md:py-16 px-6 md:px-10 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Projects"
          title="Featured Work"
        />

        {/* MOYO Flagship Spotlight */}
        {moyoProject && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="mb-10 rounded-3xl border border-slate-800 bg-slate-900/60 overflow-hidden relative group"
          >
            <div className="grid lg:grid-cols-12 gap-8 items-center p-6 sm:p-8">
              {/* Left Column: Plain Rounded Image (7 cols) */}
              <div className="lg:col-span-7">
                <div
                  onClick={() => setSelectedProject(moyoProject)}
                  className="rounded-xl overflow-hidden border border-slate-800 bg-base cursor-pointer relative aspect-[16/10]"
                >
                  <img
                    src={moyoProject.image}
                    alt={moyoProject.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Right Column: Project Story & Specs (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-signal/10 border border-signal/30 text-signal">
                      Production Flagship
                    </span>
                    <span className="text-xs text-slate-400">
                      {moyoProject.date}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight">
                    <span className="text-signal">MOYO</span> — All-in-One Service Ecosystem
                  </h3>

                  <div className="flex items-center gap-2 mt-2.5 mb-4 flex-wrap">
                    <span className="text-xs text-signal bg-signal/10 border border-signal/30 px-2.5 py-0.5 rounded-full">
                      170+ Bookable Services
                    </span>
                    <span className="text-xs text-slate-300 bg-base px-2.5 py-0.5 rounded-full border border-slate-800">
                      Admin Panel &amp; CRM
                    </span>
                    <span className="text-xs text-slate-300 bg-base px-2.5 py-0.5 rounded-full border border-slate-800">
                      3 Microservices
                    </span>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mb-5">
                    A production hyper-local service platform powering{" "}
                    <strong className="text-white font-medium">170+ bookable services</strong> across Noida. Built the customer portals, vendor systems, and a dedicated{" "}
                    <strong className="text-white font-medium">Operations Admin Panel &amp; CRM</strong> for real-time dispatch, vendor management, and analytics. Backend split into 3 microservices with NestJS &amp; Express.js, PostgreSQL with Prisma &amp; Knex.js, and automated Docker pipelines on AWS EC2.
                  </p>

                  {/* Architecture Checklist */}
                  <div className="space-y-2 mb-5 text-xs text-slate-200">
                    <div className="flex items-center gap-2">
                      <FiCheck className="w-4 h-4 text-signal shrink-0" />
                      <span>Custom Admin Panel &amp; Operations CRM with RBAC</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiCheck className="w-4 h-4 text-signal shrink-0" />
                      <span>3 Microservices (NestJS &amp; Express.js)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiCheck className="w-4 h-4 text-signal shrink-0" />
                      <span>PostgreSQL schema optimization with Prisma &amp; Knex.js</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FiCheck className="w-4 h-4 text-signal shrink-0" />
                      <span>Automated Docker &amp; AWS EC2 CI/CD deployment</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {moyoProject.tags.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] text-slate-300 bg-base px-2.5 py-1 rounded-lg border border-slate-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-slate-800">
                  {moyoProject.github && (
                    <a
                      href={moyoProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto min-h-[40px] justify-center inline-flex items-center gap-2 text-xs uppercase tracking-wider px-5 py-2.5 rounded-full bg-signal text-base font-semibold hover:bg-signal-light transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" /> GitHub Profile
                    </a>
                  )}
                  <button
                    onClick={() => setSelectedProject(moyoProject)}
                    className="w-full sm:w-auto min-h-[40px] justify-center inline-flex items-center gap-2 text-xs uppercase tracking-wider font-medium px-4 py-2.5 rounded-full border border-slate-800 hover:border-signal/50 text-slate-200 hover:text-signal transition-colors"
                  >
                    Quick Specs
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Featured Case Studies Grid */}
        {featuredGridProjects.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-6">
            {featuredGridProjects.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1, margin: "-50px" }}
                transition={{ duration: 0.45, delay: (i % 2) * 0.08 }}
              >
                <article className="group h-full rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden hover:border-signal/50 flex flex-col justify-between transition-colors">
                  <div>
                    {/* Plain Rounded Screenshot */}
                    <div className="p-4 pb-0">
                      <div
                        onClick={() => setSelectedProject(p)}
                        className="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-800 cursor-pointer"
                      >
                        <img
                          src={p.image}
                          alt={p.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                        />
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-medium text-signal bg-signal/10 px-2.5 py-0.5 rounded border border-signal/30">
                          {p.badge || p.category}
                        </span>
                        <span className="text-xs text-slate-400">
                          {p.date}
                        </span>
                      </div>

                      <h4 className="font-display text-lg font-bold text-white mb-2">
                        {p.title}
                      </h4>

                      <p className="text-slate-300 text-sm leading-relaxed line-clamp-3 mb-4">
                        {p.description}
                      </p>

                      {/* Tech Pills */}
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {p.tags.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="font-mono text-[11px] text-slate-300 bg-base px-2.5 py-0.5 rounded border border-slate-800"
                          >
                            {t}
                          </span>
                        ))}
                        {p.tags.length > 4 && (
                          <span className="font-mono text-[11px] text-slate-400 px-1 py-0.5">
                            +{p.tags.length - 4}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Links Row (>=40px tall) */}
                  <div className="px-5 pb-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs uppercase tracking-wider font-medium">
                    <div className="flex items-center gap-3">
                      {p.github && (
                        <a
                          href={p.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[40px] inline-flex items-center gap-1.5 text-slate-200 hover:text-signal transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" /> Code
                        </a>
                      )}
                      {p.webapp && (
                        <a
                          href={p.webapp}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[40px] inline-flex items-center gap-1.5 text-signal hover:underline transition-colors"
                        >
                          <ExternalIcon className="w-3.5 h-3.5" /> Live
                        </a>
                      )}
                    </div>

                    <button
                      onClick={() => setSelectedProject(p)}
                      className="min-h-[40px] inline-flex items-center text-slate-300 hover:text-white px-2"
                    >
                      Details &gt;
                    </button>
                  </div>
                </article>
              </motion.div>
            ))}
          </div>
        )}

        {/* Expandable Other Projects & Utility Archive Accordion */}
        {archivedProjects.length > 0 && (
          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden">
            <button
              onClick={() => setShowOtherProjects((prev) => !prev)}
              aria-expanded={showOtherProjects}
              className="w-full min-h-[56px] flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left hover:bg-slate-800/40 transition-colors cursor-pointer"
            >
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-white">
                  Other Projects &amp; Utility Archive
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {archivedProjects.length} additional full-stack &amp; frontend builds (ERP, Job Portal, LMS, Wanderlust, Weather, Todo)
                </p>
              </div>
              <span className="min-h-[40px] inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-slate-950 bg-signal px-4 py-2 rounded-full shrink-0">
                <span>{showOtherProjects ? "Hide All" : `View All (${archivedProjects.length})`}</span>
                <FiChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ${
                    showOtherProjects ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {showOtherProjects && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden border-t border-slate-800"
                >
                  <div className="p-5 sm:p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {archivedProjects.map((p) => (
                      <div
                        key={p.id}
                        className="rounded-xl border border-slate-800 bg-base/60 p-4 flex flex-col justify-between hover:border-signal/50 transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="text-[11px] font-medium text-signal bg-signal/10 px-2 py-0.5 rounded border border-signal/30">
                              {p.badge || p.category}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {p.date}
                            </span>
                          </div>
                          <h4 className="font-display text-sm font-bold text-white mb-1.5">
                            {p.title}
                          </h4>
                          <p className="text-slate-300 text-xs leading-relaxed line-clamp-2 mb-3">
                            {p.description}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-medium">
                          <div className="flex items-center gap-3">
                            {p.github && (
                              <a
                                href={p.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-h-[40px] flex items-center gap-1 text-slate-200 hover:text-signal transition-colors"
                              >
                                <GithubIcon className="w-3.5 h-3.5" /> Code
                              </a>
                            )}
                            {p.webapp && (
                              <a
                                href={p.webapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-h-[40px] flex items-center gap-1 text-signal hover:underline transition-colors"
                              >
                                <ExternalIcon className="w-3.5 h-3.5" /> Live
                              </a>
                            )}
                          </div>
                          <button
                            onClick={() => setSelectedProject(p)}
                            className="min-h-[40px] text-slate-300 hover:text-white px-2"
                          >
                            Details &gt;
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Interactive Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-base/85">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-base border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:border-signal/50 transition-colors"
                aria-label="Close dialog"
              >
                <FiX className="w-4 h-4" />
              </button>

              <div className="mb-4">
                <span className="text-xs font-medium text-signal bg-signal/10 px-2.5 py-1 rounded-full border border-signal/30">
                  {selectedProject.badge || selectedProject.category}
                </span>
                <span className="ml-3 text-xs text-slate-400">
                  {selectedProject.date}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3">
                {selectedProject.title}
              </h3>

              {selectedProject.metrics && (
                <p className="text-xs text-signal mb-4">
                  {selectedProject.metrics}
                </p>
              )}

              {/* Full Image */}
              <div className="rounded-xl overflow-hidden border border-slate-800 mb-6 bg-base">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-auto max-h-[400px] object-cover object-top"
                />
              </div>

              <div className="space-y-4 text-slate-300 text-sm leading-relaxed mb-6">
                <p>{selectedProject.description}</p>
              </div>

              {/* Tech Stack Pills */}
              <div className="mb-8">
                <p className="text-xs uppercase tracking-wider text-white font-medium mb-2">
                  Technologies Used:
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-xs px-3 py-1 rounded-lg bg-base border border-slate-800 text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-4 border-t border-slate-800">
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[40px] justify-center inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-base border border-slate-800 hover:border-signal/50 text-slate-200 hover:text-signal text-xs uppercase tracking-wider font-medium transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />{" "}
                    {selectedProject.github === "https://github.com/Deepak8081"
                      ? "GitHub Profile"
                      : "Source Code"}
                  </a>
                )}
                {selectedProject.webapp && (
                  <a
                    href={selectedProject.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto min-h-[40px] justify-center inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-signal text-base font-semibold text-xs uppercase tracking-wider hover:bg-signal-light transition-colors"
                  >
                    <ExternalIcon className="w-4 h-4" /> View Live Application
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
