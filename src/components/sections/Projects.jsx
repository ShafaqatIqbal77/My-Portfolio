import { useMemo, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import {
  Github,
  Terminal,
  ArrowUpRight,
  Cloud,
  Container,
  GitBranch,
  Server,
  Layers,
} from 'lucide-react';
import { projects } from '../../data/projects';
import { personal } from '../../data/personal';
import Modal from '../ui/Modal';
import CaseStudyModalContent from '../projects/CaseStudyModalContent';
import ProjectCard from '../projects/ProjectCard';
import ProjectDetailModal from '../projects/ProjectDetailModal';
import {
  PROJECT_FILTERS,
  matchesProjectFilter,
  getGridSpanClass,
} from '../projects/projectMeta';
import { isPlaceholderUrl } from '../../utils/projectLinks';

const FILTER_ICONS = {
  'All Projects': Layers,
  'AWS & Cloud': Cloud,
  DevOps: Terminal,
  'Docker & Containers': Container,
  'CI/CD': GitBranch,
  'Linux & Infrastructure': Server,
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);

  // Order projects so featured case study and real-repo CI/CD project lead Row 1
  const orderedProjects = useMemo(() => {
    return [...projects].sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      const aReal = !isPlaceholderUrl(a.github);
      const bReal = !isPlaceholderUrl(b.github);
      if (aReal && !bReal) return -1;
      if (!aReal && bReal) return 1;
      return 0;
    });
  }, []);

  const filterCounts = useMemo(() => {
    return PROJECT_FILTERS.reduce((acc, filter) => {
      acc[filter] = orderedProjects.filter((p) =>
        matchesProjectFilter(p, filter)
      ).length;
      return acc;
    }, {});
  }, [orderedProjects]);

  const filteredProjects = useMemo(() => {
    return orderedProjects.filter((p) => matchesProjectFilter(p, activeFilter));
  }, [orderedProjects, activeFilter]);

  const stats = useMemo(() => {
    const uniqueTech = new Set();
    let caseStudies = 0;
    let publicRepos = 0;
    for (const p of projects) {
      if (p.caseStudy) caseStudies += 1;
      if (!isPlaceholderUrl(p.github)) publicRepos += 1;
      (p.tech || []).forEach((t) => uniqueTech.add(t));
    }
    return [
      { label: 'Projects Shipped', value: projects.length, accent: 'text-cyan-300' },
      { label: 'AWS & Cloud Labs', value: filterCounts['AWS & Cloud'] || 0, accent: 'text-sky-300' },
      { label: 'Deep Case Studies', value: caseStudies, accent: 'text-emerald-300' },
      { label: 'Tools & Tech', value: `${uniqueTech.size}+`, accent: 'text-slate-100', extra: publicRepos },
    ];
  }, [filterCounts]);

  const hasFeaturedFirst = Boolean(filteredProjects[0]?.featured);

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        aria-labelledby="projects-section-heading"
        className="relative py-20 md:py-28 bg-[#05070d] text-slate-100 overflow-x-clip"
      >
        {/* Top / Bottom hairline transitions */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-blue-500/35 to-transparent"
        />

        {/* Subtle Infrastructure Grid Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.26]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.08) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage:
              'radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 75% at 50% 45%, black 35%, transparent 100%)',
          }}
        />

        {/* Lightweight Ambient Floating Glows */}
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -18, 0], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full blur-[110px]"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.28) 0%, transparent 70%)',
          }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, 20, 0], opacity: [0.3, 0.48, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-1/3 -right-28 w-[460px] h-[460px] rounded-full blur-[120px]"
          style={{
            background: 'radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)',
          }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [0, -14, 0], opacity: [0.22, 0.38, 0.22] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute bottom-10 left-1/4 w-[380px] h-[380px] rounded-full blur-[110px]"
          style={{
            background: 'radial-gradient(circle, rgba(16,185,129,0.22) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-cyan-400/25 backdrop-blur-md mb-5"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="font-code text-[10px] sm:text-xs tracking-[0.18em] uppercase text-cyan-200">
                Infrastructure &amp; Deployments
              </span>
            </motion.div>

            <motion.h2
              id="projects-section-heading"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08] mb-5"
            >
              Featured{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                DevOps Projects
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="text-slate-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
            >
              Hands-on AWS cloud architectures, Kubernetes CI/CD pipelines,
              Dockerized applications, and hardened Linux deployments — click any
              project to inspect its full breakdown.
            </motion.p>

            {/* Telemetry Stats Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-w-2xl mx-auto"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/[0.08] bg-[#080f1d]/80 backdrop-blur-md px-3.5 py-3 text-center"
                >
                  <p className={`font-heading text-xl sm:text-2xl font-bold ${stat.accent}`}>
                    {stat.value}
                  </p>
                  <p className="font-code text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Interactive Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="flex justify-start sm:justify-center overflow-x-auto hide-scrollbar pb-2 mb-10 sm:mb-12"
          >
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#090f1d]/90 border border-white/[0.08] backdrop-blur-xl shadow-xl"
            >
              {PROJECT_FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                const Icon = FILTER_ICONS[filter] || Layers;
                const count = filterCounts[filter] || 0;

                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative whitespace-nowrap px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-[13px] font-medium flex items-center gap-1.5 transition-colors duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      isActive
                        ? 'text-slate-950 font-bold'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeProjectFilter"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 shadow-[0_6px_22px_-6px_rgba(6,182,212,0.8)]"
                      />
                    )}
                    <Icon size={13} className="relative z-10 shrink-0" />
                    <span className="relative z-10">{filter}</span>
                    <span
                      className={`relative z-10 px-1.5 py-0.5 rounded-md font-code text-[10px] leading-none ${
                        isActive
                          ? 'bg-slate-950/20 text-slate-950'
                          : 'bg-white/[0.06] text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* Dynamic Bento Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => {
                const spanClass = getGridSpanClass(
                  index,
                  filteredProjects.length,
                  hasFeaturedFirst
                );
                const isHorizontal =
                  filteredProjects.length === 1 ||
                  (filteredProjects.length === 5 && index === 0);

                return (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                    spanClass={spanClass}
                    horizontal={isHorizontal}
                    onSelect={setSelectedProject}
                  />
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Empty state safety */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-16 rounded-3xl border border-white/10 bg-[#080e1a]/80">
              <p className="text-slate-300 font-medium mb-3">
                No projects match this filter yet.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter('All Projects')}
                className="px-4 py-2 rounded-xl bg-cyan-500/15 border border-cyan-400/35 text-cyan-200 text-sm font-medium hover:bg-cyan-500/25 transition-colors"
              >
                Show All Projects
              </button>
            </div>
          )}

          {/* GitHub Footer CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="mt-12 sm:mt-16 rounded-2xl border border-white/[0.08] bg-gradient-to-r from-[#081020]/90 via-[#0b1629]/90 to-[#08161f]/90 backdrop-blur-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5"
          >
            <div className="text-center sm:text-left">
              <p className="font-code text-[11px] uppercase tracking-widest text-cyan-300 mb-1">
                Continuous Learning &amp; Building
              </p>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
                Explore more infrastructure code &amp; repositories on GitHub
              </h3>
            </div>
            <motion.a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-sm shadow-[0_10px_30px_-10px_rgba(6,182,212,0.75)] hover:brightness-110 transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Github size={17} />
              <span>Visit GitHub Profile</span>
              <ArrowUpRight size={16} />
            </motion.a>
          </motion.div>
        </div>

        {/* Project Detail / Case Study Modal */}
        <Modal
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          maxWidthClass={selectedProject?.caseStudy ? 'sm:max-w-6xl' : 'sm:max-w-5xl'}
        >
          {selectedProject &&
            (selectedProject.caseStudy ? (
              <CaseStudyModalContent project={selectedProject} />
            ) : (
              <ProjectDetailModal project={selectedProject} />
            ))}
        </Modal>
      </section>
    </MotionConfig>
  );
};

export default Projects;
