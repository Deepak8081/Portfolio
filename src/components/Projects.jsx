import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { projects } from "../data/data";
import SectionHeading from "./SectionHeading";
import { MagicCard } from "./ui/magic-card";
import { BlurFade } from "./ui/blur-fade";
import { ImageWithSkeleton } from "./ui/image-with-skeleton";
import { GithubIcon, ExternalIcon, ArrowRightIcon } from "./Icons";
import { FiX, FiCheck, FiChevronDown } from "react-icons/fi";

function ProjectThumbnail({ src, alt }) {
  const [isTall, setIsTall] = useState(false);

  return (
    <ImageWithSkeleton
      src={src}
      alt={alt}
      loading="lazy"
      onLoad={(e) => {
        const img = e.currentTarget;
        if (img.naturalWidth > 0 && img.naturalHeight / img.naturalWidth > 0.85) {
          setIsTall(true);
        }
      }}
      className={
        isTall
          ? "w-full h-full object-cover object-top group-hover:object-bottom group-hover:scale-[1.04] transition-[transform,object-position,opacity] duration-[500ms,3000ms,300ms] ease-in-out"
          : "w-full h-full object-cover object-top group-hover:scale-[1.04] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      }
    />
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [showOtherProjects, setShowOtherProjects] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const moyoProject = projects.find((p) => p.id === 0);
  const featuredGridProjects = projects.filter((p) => p.id !== 0 && p.featured);
  const archivedProjects = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-12 md:py-16 px-6 md:px-10 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Projects" title="Featured Work" />

        {/* MOYO Flagship Spotlight */}
        {moyoProject && (
          <BlurFade
            inView
            direction="up"
            offset={14}
            duration={0.5}
            blur="6px"
            className="mb-10 rounded-3xl"
          >
            <MagicCard
              mode="gradient"
              gradientSize={250}
              gradientColor="#22d3ee1a"
              gradientFrom="#06b6d4"
              gradientTo="#22d3ee"
              className="rounded-3xl"
              innerClassName="bg-[#0a111e]"
            >
              <div className="grid lg:grid-cols-12 gap-8 items-center p-6 sm:p-8">
                {/* Left Column: Plain Rounded Image (7 cols) */}
                <div className="lg:col-span-7">
                  <div
                    onClick={() => setSelectedProject(moyoProject)}
                    className="rounded-xl overflow-hidden border border-slate-800 bg-base cursor-pointer relative aspect-[16/10]"
                  >
                    <ProjectThumbnail
                      src={moyoProject.image}
                      alt={moyoProject.title}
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
                      <span className="text-signal">MOYO</span> — All-in-One
                      Service Ecosystem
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
                      A live home services platform in Noida with 170+ bookable
                      services. I built the Next.js/React customer and provider
                      portals, the{" "}
                      <strong className="text-white font-medium">
                        Operations Admin Panel &amp; CRM
                      </strong>
                      , and 3 backend microservices (NestJS &amp; Express.js)
                      for auth, bidding, and provider management.
                    </p>

                    {/* Architecture Checklist */}
                    <div className="space-y-2 mb-5 text-xs text-slate-200">
                      <div className="flex items-center gap-2">
                        <FiCheck className="w-4 h-4 text-signal shrink-0" />
                        <span>
                          Operations Admin Panel &amp; CRM (bookings, KYC &amp;
                          RBAC)
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FiCheck className="w-4 h-4 text-signal shrink-0" />
                        <span>
                          3 Microservices: Auth/Campaigns, Bidding &amp;
                          Provider Catalog
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FiCheck className="w-4 h-4 text-signal shrink-0" />
                        <span>
                          PostgreSQL (Prisma &amp; Knex.js) + Redis, BullMQ
                          queues &amp; rate limiting
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FiCheck className="w-4 h-4 text-signal shrink-0" />
                        <span>
                          Docker &amp; CI/CD (GitHub Actions, Jenkins) on AWS
                          EC2/S3
                        </span>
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
                        className="w-full sm:w-auto min-h-[40px] justify-center inline-flex items-center gap-2 text-xs uppercase tracking-wider font-medium px-4 py-2.5 rounded-full border border-slate-800 hover:border-signal/50 text-slate-200 hover:text-signal transition-all duration-200"
                      >
                        <GithubIcon className="w-4 h-4" /> Source Code
                      </a>
                    )}
                    <button
                      onClick={() => setSelectedProject(moyoProject)}
                      className="w-full sm:w-auto min-h-[40px] justify-center inline-flex items-center gap-2 text-xs uppercase tracking-wider px-5 py-2.5 rounded-full bg-signal text-base font-semibold hover:bg-signal-light transition-all duration-200"
                    >
                      View Project Details <ArrowRightIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </MagicCard>
          </BlurFade>
        )}

        {/* Featured Case Studies Grid */}
        {featuredGridProjects.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-6">
            {featuredGridProjects.map((p, i) => (
              <BlurFade
                key={p.id}
                inView
                direction="up"
                offset={14}
                delay={i * 0.07}
                duration={0.5}
                blur="6px"
                className="rounded-2xl h-full"
              >
                <MagicCard
                  mode="gradient"
                  gradientSize={250}
                  gradientColor="#22d3ee1a"
                  gradientFrom="#06b6d4"
                  gradientTo="#22d3ee"
                  className="rounded-2xl h-full"
                  innerClassName="bg-[#0a111e]"
                >
                  <article className="h-full flex flex-col justify-between">
                    <div>
                      {/* Plain Rounded Screenshot */}
                      <div className="p-4 pb-0">
                        <div
                          onClick={() => setSelectedProject(p)}
                          className="relative aspect-[16/10] rounded-xl overflow-hidden border border-slate-800 cursor-pointer"
                        >
                          <ProjectThumbnail src={p.image} alt={p.title} />
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="min-w-0 truncate text-xs font-medium text-signal bg-signal/10 px-2.5 py-0.5 rounded border border-signal/30">
                            {p.badge || p.category}
                          </span>
                          <span className="shrink-0 whitespace-nowrap text-xs text-slate-400">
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

                    {/* Links Row (>=40px tall) — slide up 4px and get stronger on card hover */}
                    <div className="px-5 pb-4 pt-3 border-t border-slate-800 flex items-center justify-between text-xs uppercase tracking-wider font-medium">
                      <div className="flex items-center gap-3">
                        {p.github && (
                          <a
                            href={p.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[40px] inline-flex items-center gap-1.5 text-slate-300 group-hover:text-white group-hover:-translate-y-1 hover:!text-signal transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          >
                            <GithubIcon className="w-3.5 h-3.5" /> Code
                          </a>
                        )}
                        {p.webapp && (
                          <a
                            href={p.webapp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[40px] inline-flex items-center gap-1.5 text-signal group-hover:text-signal-light group-hover:-translate-y-1 hover:underline transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                          >
                            <ExternalIcon className="w-3.5 h-3.5" /> Live
                          </a>
                        )}
                      </div>

                      <button
                        onClick={() => setSelectedProject(p)}
                        className="min-h-[40px] inline-flex items-center text-slate-300 group-hover:text-white group-hover:-translate-y-1 px-2 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      >
                        Details &gt;
                      </button>
                    </div>
                  </article>
                </MagicCard>
              </BlurFade>
            ))}
          </div>
        )}

        {/* Expandable Other Projects & Utility Archive Accordion */}
        {archivedProjects.length > 0 && (
          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden">
            <button
              onClick={() => setShowOtherProjects((prev) => !prev)}
              aria-expanded={showOtherProjects}
              className="w-full min-h-[56px] flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left hover:bg-white/[0.04] transition-colors duration-200 cursor-pointer"
            >
              <div>
                <h3 className="font-display text-base sm:text-lg font-bold text-white">
                  Other Projects &amp; Utility Archive
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {archivedProjects.length} additional full-stack, automation &amp;
                  frontend builds (JVS, Automation Bot, WhatsApp CRM, Grano,
                  Wanderlust)
                </p>
              </div>
              <span className="min-h-[40px] inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-slate-950 bg-signal px-4 py-2 rounded-full shrink-0">
                <span>
                  {showOtherProjects
                    ? "Hide All"
                    : `View All (${archivedProjects.length})`}
                </span>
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
                  initial={
                    shouldReduceMotion ? false : { height: 0, opacity: 0 }
                  }
                  animate={{ height: "auto", opacity: 1 }}
                  exit={
                    shouldReduceMotion ? undefined : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-t border-slate-800"
                >
                  <div className="p-5 sm:p-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {archivedProjects.map((p, idx) => (
                      <motion.div
                        key={p.id}
                        initial={
                          shouldReduceMotion ? false : { opacity: 0, y: 10 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.35,
                          delay: idx * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="group/archive rounded-xl border border-slate-800 bg-base/60 p-4 flex flex-col justify-between hover:bg-white/[0.04] hover:border-signal/40 transition-colors duration-200"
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
                                className="min-h-[40px] flex items-center gap-1 text-slate-200 hover:text-signal transition-colors duration-200"
                              >
                                <GithubIcon className="w-3.5 h-3.5" /> Code
                              </a>
                            )}
                            {p.webapp && (
                              <a
                                href={p.webapp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="min-h-[40px] flex items-center gap-1 text-signal hover:underline transition-colors duration-200"
                              >
                                <ExternalIcon className="w-3.5 h-3.5" /> Live
                              </a>
                            )}
                          </div>
                          <button
                            onClick={() => setSelectedProject(p)}
                            className="min-h-[40px] inline-flex items-center gap-1 text-slate-300 hover:text-white px-2"
                          >
                            <span>Details</span>
                            <ArrowRightIcon className="w-3 h-3 transition-transform duration-200 group-hover/archive:translate-x-1" />
                          </button>
                        </div>
                      </motion.div>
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
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-6 bg-base/85 backdrop-blur-sm">
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, scale: 0.96, y: 14 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 0, scale: 0.96, y: 14 }
              }
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 w-10 h-10 rounded-full bg-base border border-slate-800 flex items-center justify-center text-slate-300 hover:text-white hover:border-signal/50 transition-colors duration-200"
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
              {selectedProject.image && (
                <div className="rounded-xl overflow-hidden border border-slate-800 mb-6 bg-base aspect-[16/10]">
                  <ImageWithSkeleton
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )}

              <div className="space-y-4 text-slate-300 text-sm leading-relaxed mb-6">
                <p>{selectedProject.description}</p>
              </div>

              {selectedProject.details?.length > 0 && (
                <div className="space-y-4 mb-6">
                  {selectedProject.details.map((section) => (
                    <div
                      key={section.heading}
                      className="rounded-2xl bg-base/70 border border-slate-800 p-4 sm:p-5"
                    >
                      <h4 className="text-xs uppercase tracking-wider text-signal font-semibold mb-3">
                        {section.heading}
                      </h4>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {section.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <FiCheck className="w-4 h-4 text-signal shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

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
                    className="w-full sm:w-auto min-h-[40px] justify-center inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-base border border-slate-800 hover:border-signal/50 text-slate-200 hover:text-signal text-xs uppercase tracking-wider font-medium transition-colors duration-200"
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
                    className="w-full sm:w-auto min-h-[40px] justify-center inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-signal text-base font-semibold text-xs uppercase tracking-wider hover:bg-signal-light transition-colors duration-200"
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
