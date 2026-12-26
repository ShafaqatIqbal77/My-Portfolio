import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Server,
  Shield,
  ChevronDown,
  Lightbulb,
  Rocket,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react';
import ArchitectureDiagram from './ArchitectureDiagram';
import CodeSnippetBlock from './CodeSnippetBlock';
import { getDisplayStatus, hasLiveDemo } from './projectMeta';
import { isPlaceholderUrl, handleProjectLinkClick } from '../../utils/projectLinks';

const SECTION_LINKS = [
  { id: 'cs-architecture', label: 'Architecture' },
  { id: 'cs-timeline', label: 'Deployment Steps' },
  { id: 'cs-troubleshooting', label: 'Challenges & Fixes' },
  { id: 'cs-learnings', label: 'Learnings & Next' },
];

const CaseStudyModalContent = ({ project }) => {
  const { caseStudy } = project;
  const [openTroubleshootingId, setOpenTroubleshootingId] = useState(
    caseStudy.troubleshooting?.[0]?.id || null
  );

  const isRealGithub = !isPlaceholderUrl(project.github);
  const showLiveLink = hasLiveDemo(project);
  const displayStatus = getDisplayStatus(project);

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="p-5 sm:p-8 lg:p-10 space-y-9 text-slate-100">
      {/* Header */}
      <header className="space-y-5 pr-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-code font-medium bg-cyan-500/15 text-cyan-200 border border-cyan-400/35">
            <Sparkles size={12} />
            Featured Case Study
          </span>
          <span className="px-3 py-1 rounded-full text-xs font-code bg-white/[0.05] text-slate-300 border border-white/10">
            {project.category}
          </span>
          {displayStatus && displayStatus !== 'Case Study' && (
            <span className="px-3 py-1 rounded-full text-xs font-medium border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
              {displayStatus}
            </span>
          )}
          {project.region && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-code border border-white/10 bg-white/[0.04] text-slate-300">
              <MapPin size={12} className="text-cyan-400" />
              {project.region}
            </span>
          )}
        </div>

        <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
          {project.title}
        </h2>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-4xl">
          {caseStudy.summary}
        </p>

        {/* Key Project Metrics (strictly from real caseStudy arrays) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Deploy Steps', value: `${caseStudy.timeline?.length || 0}`, tone: 'text-cyan-300' },
            { label: 'Issues Solved', value: `${caseStudy.troubleshooting?.length || 0}`, tone: 'text-emerald-300' },
            { label: 'Stack Tools', value: `${project.tech?.length || 0}`, tone: 'text-sky-300' },
            { label: 'AWS Region', value: project.region || 'EC2', tone: 'text-slate-100' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3"
            >
              <p className="text-[10px] font-code uppercase tracking-wider text-slate-400">
                {stat.label}
              </p>
              <p className={`mt-1 font-heading font-bold text-lg sm:text-xl ${stat.tone}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span
              key={item}
              className="px-3 py-1.5 rounded-lg bg-[#0b1322] border border-white/10 font-code text-xs text-slate-200"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          {isRealGithub ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-sm hover:brightness-110 transition-all shadow-lg shadow-cyan-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Github size={16} />
              GitHub Repository
            </a>
          ) : (
            <button
              type="button"
              onClick={(e) => handleProjectLinkClick(project.github, e)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] text-slate-200 border border-white/15 font-semibold text-sm hover:bg-white/[0.1] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Github size={16} />
              Repository Link Coming Soon
            </button>
          )}
          {showLiveLink && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500/15 text-emerald-200 border border-emerald-400/35 font-semibold text-sm hover:bg-emerald-500/25 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <ExternalLink size={16} />
              Live Deployment
            </a>
          )}
        </div>

        {/* Section Jump Pills */}
        <nav
          aria-label="Case study sections"
          className="flex items-center gap-2 overflow-x-auto hide-scrollbar pt-3 border-t border-white/[0.08]"
        >
          {SECTION_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => scrollToSection(link.id)}
              className="whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-code text-slate-300 bg-white/[0.04] border border-white/[0.08] hover:border-cyan-400/40 hover:text-cyan-200 hover:bg-cyan-500/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {link.label}
            </button>
          ))}
        </nav>
      </header>

      {/* Architecture Diagram */}
      <motion.section
        id="cs-architecture"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        aria-labelledby="case-study-arch-heading"
        className="space-y-4 scroll-mt-6"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-400/25 text-cyan-300 flex items-center justify-center shrink-0">
            <Server size={17} />
          </div>
          <h3 id="case-study-arch-heading" className="font-heading text-xl sm:text-2xl font-bold text-white">
            Solution Architecture
          </h3>
        </div>
        <ArchitectureDiagram />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
          <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.08] flex items-start gap-2.5">
            <Shield size={16} className="text-cyan-400 mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-white">Security Group</p>
              <p className="text-slate-400 mt-0.5">Inbound limited to ports 22, 80, and 443.</p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.08] flex items-start gap-2.5">
            <Server size={16} className="text-sky-400 mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-white">Runtime Matching</p>
              <p className="text-slate-400 mt-0.5">PHP-FPM 8.2 via packages.sury.org on Ubuntu 26.04 LTS.</p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/[0.025] border border-white/[0.08] flex items-start gap-2.5">
            <CheckCircle2 size={16} className="text-emerald-400 mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-white">Least-Privilege Setup</p>
              <p className="text-slate-400 mt-0.5">www-data web ownership & dedicated MySQL 8.4 user.</p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Deployment Timeline */}
      <motion.section
        id="cs-timeline"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        aria-labelledby="case-study-timeline-heading"
        className="space-y-5 scroll-mt-6"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-400/25 text-sky-300 flex items-center justify-center shrink-0">
            <Terminal size={17} />
          </div>
          <h3 id="case-study-timeline-heading" className="font-heading text-xl sm:text-2xl font-bold text-white">
            Implementation Steps ({caseStudy.timeline.length})
          </h3>
        </div>

        <ol className="relative border-l border-cyan-500/25 ml-3 sm:ml-4 space-y-5">
          {caseStudy.timeline.map((item, idx) => (
            <motion.li
              key={item.step}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
              className="pl-6 sm:pl-8 relative"
            >
              <span className="absolute -left-[13px] top-1 w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 font-code text-xs font-bold flex items-center justify-center shadow-[0_0_16px_rgba(6,182,212,0.5)]">
                {item.step}
              </span>
              <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.025] border border-white/[0.08] hover:border-cyan-400/25 transition-colors">
                <h4 className="font-heading font-bold text-base sm:text-lg text-white mb-1.5">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.detail}
                </p>
                {item.snippet && (
                  <CodeSnippetBlock
                    code={item.snippet}
                    language={item.snippetLang || 'bash'}
                  />
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </motion.section>

      {/* Troubleshooting Accordion */}
      <motion.section
        id="cs-troubleshooting"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        aria-labelledby="case-study-troubleshooting-heading"
        className="space-y-4 scroll-mt-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 id="case-study-troubleshooting-heading" className="font-heading text-xl sm:text-2xl font-bold text-white flex items-center gap-2.5">
            <AlertTriangle size={20} className="text-amber-400 shrink-0" />
            Troubleshooting Log ({caseStudy.troubleshooting.length} Real Issues)
          </h3>
          <span className="text-xs font-code text-slate-400">
            Problem → Root Cause → Fix
          </span>
        </div>

        <div className="space-y-3">
          {caseStudy.troubleshooting.map((issue, idx) => {
            const isOpen = openTroubleshootingId === issue.id;
            const panelId = `troubleshoot-panel-${issue.id}`;
            const triggerId = `troubleshoot-trigger-${issue.id}`;

            return (
              <div
                key={issue.id}
                className={`rounded-2xl border overflow-hidden transition-colors ${
                  isOpen
                    ? 'border-cyan-400/35 bg-[#0a1322]'
                    : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                }`}
              >
                <h4>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setOpenTroubleshootingId(isOpen ? null : issue.id)
                    }
                    className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 h-6 rounded-lg bg-amber-500/15 border border-amber-400/25 text-amber-300 font-code text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <span className="font-semibold text-sm sm:text-base text-slate-100 truncate">
                        {issue.problem}
                      </span>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-cyan-300' : ''
                      }`}
                    />
                  </button>
                </h4>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-5 pb-5 pt-2 border-t border-white/[0.08] space-y-3 text-xs sm:text-sm">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                          <div className="p-3.5 rounded-xl bg-amber-500/[0.05] border border-amber-400/20">
                            <p className="text-[10px] font-code uppercase tracking-wider font-bold text-amber-300 mb-1">
                              Root Cause
                            </p>
                            <p className="text-slate-300 leading-relaxed">
                              {issue.rootCause}
                            </p>
                          </div>
                          <div className="p-3.5 rounded-xl bg-emerald-500/[0.05] border border-emerald-400/20">
                            <p className="text-[10px] font-code uppercase tracking-wider font-bold text-emerald-300 mb-1">
                              Fix Applied
                            </p>
                            <p className="text-slate-300 leading-relaxed">
                              {issue.fix}
                            </p>
                          </div>
                        </div>
                        {issue.snippet && (
                          <CodeSnippetBlock
                            code={issue.snippet}
                            language={issue.snippetLang || 'bash'}
                          />
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* Learnings & Planned Next */}
      <div id="cs-learnings" className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2 scroll-mt-6">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          aria-labelledby="case-study-learned-heading"
          className="p-5 sm:p-6 rounded-2xl bg-white/[0.025] border border-white/[0.08] space-y-4"
        >
          <h3 id="case-study-learned-heading" className="font-heading text-lg sm:text-xl font-bold text-white flex items-center gap-2">
            <Lightbulb size={18} className="text-emerald-400 shrink-0" />
            Key Learnings
          </h3>
          <ul className="space-y-3">
            {caseStudy.learned.map((item) => (
              <li key={item.title} className="flex items-start gap-2.5 text-xs sm:text-sm">
                <CheckCircle2 size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                <div>
                  <span className="font-semibold text-white">{item.title}: </span>
                  <span className="text-slate-300 leading-relaxed">{item.detail}</span>
                </div>
              </li>
            ))}
          </ul>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.06 }}
          aria-labelledby="case-study-planned-heading"
          className="p-5 sm:p-6 rounded-2xl bg-sky-500/[0.05] border border-sky-400/20 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 id="case-study-planned-heading" className="font-heading text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <Rocket size={18} className="text-sky-400 shrink-0" />
              Planned Next
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-code uppercase tracking-wider bg-sky-500/15 text-sky-300 border border-sky-400/30">
              Planned (Not Done)
            </span>
          </div>
          <ul className="space-y-2.5">
            {caseStudy.plannedNext.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300"
              >
                <span className="w-2 h-2 rounded-full bg-sky-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      </div>
    </div>
  );
};

export default CaseStudyModalContent;
