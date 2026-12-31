import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  MapPin,
  Sparkles,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import ProjectVisual from './ProjectVisual';
import {
  ACCENT_STYLES,
  getDisplayStatus,
  getProjectAchievements,
  getProjectDomainTags,
  getProjectVisualMeta,
  hasLiveDemo,
} from './projectMeta';
import { isPlaceholderUrl, handleProjectLinkClick } from '../../utils/projectLinks';

const ProjectCard = ({
  project,
  index = 0,
  spanClass = 'md:col-span-1 lg:col-span-6',
  horizontal = false,
  onSelect,
}) => {
  const cardRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const meta = getProjectVisualMeta(project);
  const accent = ACCENT_STYLES[meta.accent] || ACCENT_STYLES.cyan;
  const displayStatus = getDisplayStatus(project);
  const domainTags = getProjectDomainTags(project);
  const achievements = getProjectAchievements(project);
  const isRealGithub = !isPlaceholderUrl(project.github);
  const showPendingGithub = !project.hideUnprovidedLinks;
  const showLiveDemo = hasLiveDemo(project);

  // Subtle 3D tilt (GPU-accelerated, zero React re-renders)
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [3.5, -3.5]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-4, 4]), springConfig);
  const spotlightBg = useTransform(
    [spotX, spotY],
    ([x, y]) => `radial-gradient(420px circle at ${x}% ${y}%, ${accent.spot}, transparent 68%)`
  );

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    mouseX.set(px);
    mouseY.set(py);
    spotX.set(px * 100);
    spotY.set(py * 100);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const maxVisibleTech = project.featured || horizontal ? 8 : 5;
  const visibleTech = (project.tech || []).slice(0, maxVisibleTech);
  const remainingTech = (project.tech || []).length - visibleTech.length;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96, y: -10 }}
      transition={{
        duration: 0.42,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`${spanClass} h-full`}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        onClick={() => onSelect(project)}
        className={`group relative h-full rounded-[24px] p-[1px] cursor-pointer transition-shadow duration-500 ${
          project.featured
            ? 'shadow-[0_20px_60px_-20px_rgba(6,182,212,0.3)] hover:shadow-[0_28px_80px_-18px_rgba(6,182,212,0.45)]'
            : 'shadow-[0_14px_40px_-22px_rgba(0,0,0,0.9)] hover:shadow-[0_24px_65px_-20px_rgba(6,182,212,0.28)]'
        }`}
      >
        {/* Base subtle border */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[24px] bg-gradient-to-br from-white/[0.12] via-white/[0.04] to-white/[0.08]"
        />
        {/* Animated gradient hover border */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 rounded-[24px] opacity-0 transition-opacity duration-500 ${
            project.featured ? 'opacity-65 group-hover:opacity-100' : 'group-hover:opacity-100'
          }`}
          style={{ background: accent.borderGrad }}
        />

        {/* Inner card surface */}
        <div
          className={`relative h-full rounded-[23px] bg-[#080d18]/95 backdrop-blur-xl overflow-hidden flex ${
            horizontal ? 'flex-col lg:flex-row' : 'flex-col'
          }`}
        >
          {/* Cursor-tracking spotlight */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
              style={{ background: spotlightBg }}
            />
          )}

          {/* Project Preview Area */}
          <div
            className={`relative shrink-0 overflow-hidden bg-[#040812] ${
              horizontal
                ? 'w-full lg:w-[48%] h-56 sm:h-64 lg:h-auto lg:min-h-[340px]'
                : project.featured
                  ? 'w-full h-56 sm:h-64'
                  : 'w-full h-52 sm:h-56'
            }`}
          >
            <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.04]">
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

            {/* Subtle overlay badges (bottom of visual for clean header bar) */}
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {project.featured && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-cyan-500/20 text-cyan-200 border border-cyan-400/40 backdrop-blur-md">
                    <Sparkles size={10} />
                    Featured Case Study
                  </span>
                )}
                {domainTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-code bg-[#050a14]/80 text-slate-200 border border-white/10 backdrop-blur-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {project.region && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-code bg-[#050a14]/80 text-slate-300 border border-white/10 backdrop-blur-md">
                  <MapPin size={10} className="text-cyan-400" />
                  {project.region}
                </span>
              )}
            </div>
          </div>

          {/* Card Content */}
          <div
            className={`relative z-10 flex flex-col flex-1 p-5 sm:p-6 ${
              horizontal ? 'lg:p-8 justify-between' : ''
            }`}
          >
            <div>
              {/* Meta row */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-code uppercase tracking-wider text-slate-400">
                  <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
                  {project.category}
                </span>
                {displayStatus && (
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-medium border ${accent.softBg} ${accent.softBorder} ${accent.text}`}
                  >
                    {displayStatus}
                  </span>
                )}
              </div>

              {/* Title */}
              <h3
                className={`font-heading font-bold text-slate-50 leading-snug tracking-tight mb-2.5 transition-colors duration-300 group-hover:text-cyan-300 ${
                  project.featured || horizontal
                    ? 'text-xl sm:text-2xl'
                    : 'text-lg sm:text-xl'
                }`}
              >
                {project.title}
              </h3>

              {/* Description */}
              <p
                className={`text-slate-400 leading-relaxed mb-4 ${
                  horizontal ? 'text-sm sm:text-[15px]' : 'text-xs sm:text-sm line-clamp-3'
                }`}
              >
                {project.description}
              </p>

              {/* Key Achievements (real existing data only) */}
              {achievements.length > 0 && (
                <div className="mb-4 space-y-1.5">
                  {project.caseStudy ? (
                    <div className="flex flex-wrap gap-2">
                      {achievements.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/[0.08] border border-emerald-400/20 text-[11px] font-code text-emerald-300"
                        >
                          <CheckCircle2 size={11} className="shrink-0" />
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <ul className="space-y-1">
                      {achievements.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-slate-300/90 leading-snug"
                        >
                          <CheckCircle2
                            size={12}
                            className="text-emerald-400 shrink-0 mt-0.5"
                          />
                          <span className="line-clamp-1">{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Tech & Actions */}
            <div className="mt-auto pt-4 space-y-4">
              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5">
                {visibleTech.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-code text-slate-300 bg-white/[0.04] border border-white/[0.08] group-hover:border-white/[0.14] transition-colors"
                  >
                    {tech}
                  </span>
                ))}
                {remainingTech > 0 && (
                  <span className="px-2 py-1 rounded-md text-[10px] font-code text-slate-400 bg-white/[0.03] border border-white/[0.06]">
                    +{remainingTech}
                  </span>
                )}
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 pt-4 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(project);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    project.caseStudy
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-[0_6px_20px_-6px_rgba(6,182,212,0.7)] hover:brightness-110'
                      : 'bg-white/[0.06] text-slate-100 border border-white/10 hover:bg-cyan-500/15 hover:border-cyan-400/40 hover:text-cyan-200'
                  }`}
                >
                  {project.caseStudy ? (
                    <>
                      <BookOpen size={14} />
                      Read Case Study
                    </>
                  ) : (
                    <>
                      View Details
                      <ArrowUpRight size={14} />
                    </>
                  )}
                </button>

                <div className="flex items-center gap-2">
                  {isRealGithub ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open GitHub repository for ${project.title}`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-200 bg-white/[0.05] border border-white/10 hover:bg-emerald-500/15 hover:border-emerald-400/40 hover:text-emerald-200 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
                    >
                      <Github size={14} />
                      <span>GitHub</span>
                    </a>
                  ) : showPendingGithub ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleProjectLinkClick(project.github, e);
                      }}
                      title="Repository link not yet added"
                      aria-label={`GitHub link pending for ${project.title}`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-400 bg-white/[0.03] border border-white/[0.08] hover:text-slate-200 hover:border-white/20 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <Github size={14} />
                      <span>Repo Soon</span>
                    </button>
                  ) : null}

                  {showLiveDemo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open live demo for ${project.title}`}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-cyan-200 bg-cyan-500/10 border border-cyan-400/30 hover:bg-cyan-500/20 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                    >
                      <ExternalLink size={14} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
};

export default ProjectCard;
