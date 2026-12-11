import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { skills } from "../data/data";
import SectionHeading from "./SectionHeading";
import { FiSearch, FiCode, FiCpu, FiDatabase, FiTool, FiCheck } from "react-icons/fi";

const categoryIcons = {
  Frontend: FiCode,
  Backend: FiCpu,
  "DevOps, Cloud & Tools": FiTool,
  "Database & ORM": FiDatabase,
};

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", ...skills.map((s) => s.title)];

  const filteredGroups = useMemo(() => {
    return skills
      .filter((group) => {
        if (activeCategory === "All") return true;
        return group.title === activeCategory;
      })
      .map((group) => {
        if (!searchQuery.trim()) return group;
        const matchingSkills = group.skills.filter((s) =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase().trim()),
        );
        return {
          ...group,
          skills: matchingSkills,
        };
      })
      .filter((group) => group.skills.length > 0);
  }, [activeCategory, searchQuery]);

  return (
    <section
      id="skills"
      className="py-12 md:py-16 px-6 md:px-10 bg-surface/30 border-y border-slate-800 relative"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Tools & Technologies"
        />

        {/* Filter Controls: Category Pills & Real-time Search Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-slate-900/60 border border-slate-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-medium transition-colors ${
                  activeCategory === cat
                    ? "bg-signal text-slate-950 font-semibold"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/60"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Quick Search */}
          <div className="relative min-w-[240px]">
            <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search e.g. Docker, NestJS..."
              className="w-full min-h-[40px] bg-slate-900/60 border border-slate-800 focus:border-signal rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Skills Groups Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredGroups.map((group) => {
              const IconComp = categoryIcons[group.title] || FiCode;

              return (
                <motion.div
                  key={group.title}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl p-6 border border-slate-800 bg-slate-900/60 flex flex-col justify-between"
                >
                  <div>
                    {/* Header with Icon and Count */}
                    <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-800">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-lg bg-base border border-slate-800 text-signal flex items-center justify-center">
                          <IconComp className="w-4 h-4" />
                        </span>
                        <h3 className="font-display text-base font-semibold text-white">
                          {group.title}
                        </h3>
                      </div>
                      <span className="text-xs text-signal">
                        {group.skills.length} skills
                      </span>
                    </div>

                    {/* Skills Badges Grid */}
                    <div className="flex flex-wrap gap-2.5">
                      {group.skills.map((s) => (
                        <div
                          key={s.name}
                          className="flex items-center gap-2.5 border border-slate-800 bg-base/60 hover:border-signal/50 rounded-xl pl-2 pr-3 py-1.5 transition-colors cursor-default"
                        >
                          <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-slate-900 border border-slate-800 p-1 shrink-0">
                            <img
                              src={s.image}
                              alt={s.name}
                              className={`w-3.5 h-3.5 object-contain ${
                                ["Express.js", "GitHub", "Next.js", "Prisma"].includes(s.name)
                                  ? "invert"
                                  : ""
                              }`}
                              loading="lazy"
                            />
                          </span>
                          <span className="font-mono text-xs text-slate-200 font-medium">
                            {s.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredGroups.length === 0 && (
          <div className="text-center py-16 text-muted font-mono text-xs">
            No technologies found matching "{searchQuery}".
          </div>
        )}
      </div>
    </section>
  );
}
