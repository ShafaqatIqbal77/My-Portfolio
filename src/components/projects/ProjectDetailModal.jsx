import {
  Github,
  ExternalLink,
  MapPin,
  CheckCircle2,
  Rocket,
  Cpu,
  Layers,
  Terminal,
} from 'lucide-react';
import ProjectVisual from './ProjectVisual';
import {
  ACCENT_STYLES,
  getDisplayStatus,
  getProjectConcepts,
  getProjectDomainTags,
  getProjectVisualMeta,
  hasLiveDemo,
} from './projectMeta';
import { isPlaceholderUrl, handleProjectLinkClick } from '../../utils/projectLinks';

const ProjectDetailModal = ({ project }) => {
  const meta = getProjectVisualMeta(project);
  const accent = ACCENT_STYLES[meta.accent] || ACCENT_STYLES.cyan;
  const displayStatus = getDisplayStatus(project);
  const domainTags = getProjectDomainTags(project);
  const concepts = getProjectConcepts(project);
  const isRealGithub = !isPlaceholderUrl(project.github);
  const showLiveDemo = hasLiveDemo(project);

  return (
    <div className="p-5 sm:p-8 lg:p-10 space-y-8 text-slate-100">
      {/* Header */}
      <header className="space-y-4 pr-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-code font-medium bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
            {project.category}
          </span>
          {domainTags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-full text-[11px] font-code bg-white/[0.05] text-slate-300 border border-white/10"
            >
              {tag}
            </span>
          ))}
          {displayStatus && (
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium border ${accent.softBg} ${accent.softBorder} ${accent.text}`}
            >
              {displayStatus}
            </span>
          )}
          {project.region && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-code bg-white/[0.04] text-slate-300 border border-white/10">
              <MapPin size={12} className="text-cyan-400" />
              {project.region}
            </span>
          )}
        </div>

        <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
          {project.title}
        </h2>

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
          {project.description}
        </p>
      </header>

      {/* Solution Architecture Preview */}
      <section aria-labelledby="detail-arch-heading" className="space-y-3">
        <h3
          id="detail-arch-heading"
          className="font-heading text-base sm:text-lg font-bold text-white flex items-center gap-2"
        >
          <Terminal size={17} className="text-cyan-400" />
          Solution Architecture Overview
        </h3>
        <div className="rounded-2xl overflow-hidden border border-white/10 h-56 sm:h-64 md:h-72 shadow-2xl">
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <ProjectVisual project={project} />
          )}
        </div>
      </section>

      {/* Two-Column Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Implementation Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <section className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6 space-y-4">
            <h3 className="font-heading text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <CheckCircle2 size={17} className="text-emerald-400 shrink-0" />
              Implementation Highlights
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Key DevOps Concepts */}
        {concepts.length > 0 && (
          <section
            className={`rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 sm:p-6 space-y-4 ${
              !project.highlights?.length ? 'lg:col-span-2' : ''
            }`}
          >
            <h3 className="font-heading text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <Layers size={17} className="text-sky-400 shrink-0" />
              Key DevOps Concepts Applied
            </h3>
            <div className="flex flex-wrap gap-2">
              {concepts.map((concept) => (
                <span
                  key={concept}
                  className="px-3 py-2 rounded-xl text-xs font-code text-cyan-200 bg-cyan-500/[0.08] border border-cyan-400/20"
                >
                  {concept}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Planned Next */}
      {project.plannedNext && project.plannedNext.length > 0 && (
        <section className="rounded-2xl border border-sky-400/20 bg-sky-500/[0.05] p-5 sm:p-6 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-heading text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <Rocket size={17} className="text-sky-400 shrink-0" />
              Planned Enhancements
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-code uppercase tracking-wider bg-sky-500/15 text-sky-300 border border-sky-400/30">
              Planned
            </span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs sm:text-sm text-slate-300">
            {project.plannedNext.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2 rounded-xl bg-[#070d18]/70 border border-white/[0.08] px-3 py-2.5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Technologies Used */}
      <section className="space-y-3">
        <h3 className="font-heading text-base sm:text-lg font-bold text-white flex items-center gap-2">
          <Cpu size={17} className="text-cyan-400 shrink-0" />
          Technologies Used
        </h3>
        <div className="flex flex-wrap gap-2">
          {(project.tech || []).map((item) => (
            <span
              key={item}
              className="px-3.5 py-1.5 rounded-xl bg-[#0b1322] border border-white/10 font-code text-xs sm:text-sm text-slate-200"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Footer Actions */}
      <footer className="flex flex-wrap items-center gap-3 pt-6 border-t border-white/10">
        {isRealGithub ? (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-sm hover:brightness-110 transition-all shadow-lg shadow-cyan-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Github size={16} />
            View Source on GitHub
          </a>
        ) : (
          <button
            type="button"
            onClick={(e) => handleProjectLinkClick(project.github, e)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] text-slate-200 border border-white/15 font-semibold text-sm hover:bg-white/[0.1] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Github size={16} />
            Repository Link Coming Soon
          </button>
        )}

        {showLiveDemo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500/15 text-emerald-200 border border-emerald-400/35 font-semibold text-sm hover:bg-emerald-500/25 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            <ExternalLink size={16} />
            Open Live Deployment
          </a>
        )}
      </footer>
    </div>
  );
};

export default ProjectDetailModal;
