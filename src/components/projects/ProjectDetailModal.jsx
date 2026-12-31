import {
  Github,
  ExternalLink,
  MapPin,
  CheckCircle2,
  Image,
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
  const showPendingGithub = !project.hideUnprovidedLinks;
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

      {project.workflow?.length > 0 && (
        <section aria-labelledby="detail-workflow-heading" className="space-y-4">
          <h3 id="detail-workflow-heading" className="font-heading text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <Layers size={17} className="text-cyan-400" />
            Architecture &amp; Workflow
          </h3>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.workflow.map((stage, index) => (
              <li key={stage.title} className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 font-code text-xs font-bold text-cyan-300">
                  {index + 1}
                </span>
                <div>
                  <h4 className="text-sm font-semibold text-white">{stage.title}</h4>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-slate-400">{stage.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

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

      {project.explored?.length > 0 && (
        <section aria-labelledby="detail-explored-heading" className="rounded-2xl border border-amber-400/20 bg-amber-500/[0.04] p-5 sm:p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 id="detail-explored-heading" className="font-heading text-base sm:text-lg font-bold text-white">
              Explored
            </h3>
            <span className="rounded-full border border-amber-400/25 bg-amber-500/10 px-2.5 py-1 text-[10px] font-code uppercase tracking-wider text-amber-300">
              Not presented as implemented
            </span>
          </div>
          <ul className="space-y-2 text-sm text-slate-300">
            {project.explored.map((item) => (
              <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.learnings?.length > 0 && (
        <section aria-labelledby="detail-learnings-heading" className="rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.04] p-5 sm:p-6 space-y-3">
          <h3 id="detail-learnings-heading" className="font-heading text-base sm:text-lg font-bold text-white">
            Key Learnings
          </h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-slate-300">
            {project.learnings.map((item) => (
              <li key={item} className="rounded-xl border border-white/[0.08] bg-[#070d18]/70 p-3 leading-relaxed">
                {item}
              </li>
            ))}
          </ul>
        </section>
      )}

      {Array.isArray(project.screenshots) && (
        <section aria-labelledby="detail-screenshots-heading" className="space-y-3">
          <h3 id="detail-screenshots-heading" className="font-heading text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <Image size={17} className="text-cyan-400" />
            Project Screenshots
          </h3>
          {project.screenshots.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.screenshots.map((screenshot) => (
                <figure key={screenshot.src} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
                  <img src={screenshot.src} alt={screenshot.alt || screenshot.caption} className="w-full object-cover" />
                  {screenshot.caption && <figcaption className="p-3 text-xs text-slate-400">{screenshot.caption}</figcaption>}
                </figure>
              ))}
            </div>
          ) : (
            <div className="flex min-h-32 flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-6 text-center">
              <Image size={22} className="text-slate-500" aria-hidden="true" />
              <p className="text-sm font-medium text-slate-300">No project screenshots provided yet</p>
              <p className="max-w-md text-xs leading-relaxed text-slate-500">This gallery is ready for deployment, Argo CD, and monitoring screenshots when available.</p>
            </div>
          )}
        </section>
      )}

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
      {(isRealGithub || showPendingGithub || showLiveDemo) && (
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
        ) : showPendingGithub ? (
          <button
            type="button"
            onClick={(e) => handleProjectLinkClick(project.github, e)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.06] text-slate-200 border border-white/15 font-semibold text-sm hover:bg-white/[0.1] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Github size={16} />
            Repository Link Coming Soon
          </button>
        ) : null}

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
      )}
    </div>
  );
};

export default ProjectDetailModal;
