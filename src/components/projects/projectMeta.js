import { isPlaceholderUrl } from '../../utils/projectLinks';

export const PROJECT_FILTERS = [
  'All Projects',
  'AWS & Cloud',
  'DevOps',
  'Docker & Containers',
  'CI/CD',
  'Linux & Infrastructure',
];

const buildSearchText = (project) =>
  [
    project.title,
    project.category,
    project.description,
    ...(project.tech || []),
    ...(project.highlights || []),
  ]
    .join(' ')
    .toLowerCase();

/**
 * Checks whether a project belongs to a given filter tab based on its real metadata.
 */
export const matchesProjectFilter = (project, filter) => {
  if (filter === 'All Projects') return true;
  if (filter === 'DevOps') return project.category === 'DevOps';

  const haystack = buildSearchText(project);

  switch (filter) {
    case 'AWS & Cloud':
      return /\b(aws|amazon|ec2|s3|alb|iam|load balancer|target group|elastic ip|imdsv2|cloud)\b/.test(
        haystack
      );
    case 'Docker & Containers':
      return /\b(docker|dockerfile|kubernetes|kubeadm|container|containerized|pod)\b/.test(
        haystack
      );
    case 'CI/CD':
      return /\b(ci\/cd|github actions|pipeline|rollout|docker hub)\b/.test(haystack);
    case 'Linux & Infrastructure':
      return /\b(linux|ubuntu|nginx|ssh|php-fpm|security group|hardening|imdsv2|elastic ip|systemd)\b/.test(
        haystack
      );
    default:
      return project.category === filter || (project.tech || []).includes(filter);
  }
};

/**
 * Returns real category tags for a project derived strictly from its existing fields.
 */
export const getProjectDomainTags = (project) => {
  const tags = [];
  if (matchesProjectFilter(project, 'CI/CD')) tags.push('CI/CD');
  if (matchesProjectFilter(project, 'Docker & Containers')) tags.push('Containers');
  if (matchesProjectFilter(project, 'AWS & Cloud')) tags.push('AWS Cloud');
  if (matchesProjectFilter(project, 'Linux & Infrastructure')) tags.push('Linux / Infra');
  return tags.slice(0, 2);
};

/**
 * Returns true if a text value is missing or contains a raw placeholder marker.
 */
export const isPlaceholderText = (value) =>
  !value || typeof value !== 'string' || value.includes('[PLACEHOLDER');

/**
 * Returns a clean status label without exposing raw placeholder tokens.
 */
export const getDisplayStatus = (project) => {
  if (!isPlaceholderText(project.status)) return project.status;
  if (project.featured) return 'Case Study';
  if (project.region) return project.region;
  return null;
};

/**
 * Returns true only when the project has a real, non-placeholder live demo URL.
 */
export const hasLiveDemo = (project) =>
  Boolean(project?.demo && project.demo !== '#' && !isPlaceholderUrl(project.demo));

/**
 * Maps each existing project to an accurate DevOps visual theme & accent palette.
 */
export const getProjectVisualMeta = (project) => {
  switch (project.id) {
    case 1:
      return {
        type: 'ec2-lemp',
        accent: 'cyan',
        label: 'ec2-lemp-stack.conf',
        badgeText: 'AWS EC2 · LEMP',
      };
    case 6:
      return {
        type: 'cicd-k8s',
        accent: 'emerald',
        label: 'deploy-k8s.yml',
        badgeText: 'CI/CD · K8s',
      };
    case 7:
      return {
        type: 'kubernetes-monitoring',
        accent: 'cyan',
        label: 'gitops-monitoring.yml',
        badgeText: 'GitOps · Observability',
      };
    case 2:
      return {
        type: 'alb',
        accent: 'blue',
        label: 'alb-topology.tf',
        badgeText: 'ALB · Health Checks',
      };
    case 3:
      return {
        type: 'hardening',
        accent: 'emerald',
        label: 'ec2-hardening.sh',
        badgeText: 'IMDSv2 · Nginx',
      };
    case 4:
      return {
        type: 's3',
        accent: 'blue',
        label: 's3-policy.json',
        badgeText: 'S3 · IAM Storage',
      };
    case 5:
      return {
        type: 'docker-app',
        accent: 'cyan',
        label: 'Dockerfile',
        badgeText: 'Docker · Containers',
      };
    default:
      return {
        type: project.visual === 'storage' ? 's3' : project.visual === 'docker' ? 'docker-app' : 'generic',
        accent: 'cyan',
        label: 'infrastructure.yml',
        badgeText: project.category || 'DevOps',
      };
  }
};

/**
 * Returns concise accent color utility classes keyed by palette name.
 */
export const ACCENT_STYLES = {
  cyan: {
    text: 'text-cyan-300',
    softBg: 'bg-cyan-500/10',
    softBorder: 'border-cyan-400/25',
    glow: 'from-cyan-500/25 via-blue-500/10 to-transparent',
    dot: 'bg-cyan-400',
    ring: 'hover:border-cyan-400/50',
    spot: 'rgba(6, 182, 212, 0.16)',
    borderGrad: 'linear-gradient(125deg, rgba(6,182,212,0.75), rgba(59,130,246,0.45), rgba(16,185,129,0.55))',
  },
  blue: {
    text: 'text-sky-300',
    softBg: 'bg-blue-500/10',
    softBorder: 'border-blue-400/25',
    glow: 'from-blue-500/25 via-cyan-500/10 to-transparent',
    dot: 'bg-sky-400',
    ring: 'hover:border-sky-400/50',
    spot: 'rgba(59, 130, 246, 0.17)',
    borderGrad: 'linear-gradient(125deg, rgba(59,130,246,0.75), rgba(6,182,212,0.55), rgba(16,185,129,0.4))',
  },
  emerald: {
    text: 'text-emerald-300',
    softBg: 'bg-emerald-500/10',
    softBorder: 'border-emerald-400/25',
    glow: 'from-emerald-500/25 via-cyan-500/10 to-transparent',
    dot: 'bg-emerald-400',
    ring: 'hover:border-emerald-400/50',
    spot: 'rgba(16, 185, 129, 0.16)',
    borderGrad: 'linear-gradient(125deg, rgba(16,185,129,0.75), rgba(6,182,212,0.5), rgba(59,130,246,0.45))',
  },
};

/**
 * Computes balanced 12-column spans so filtered views avoid orphan cards.
 */
export const getGridSpanClass = (index, total, hasFeaturedFirst) => {
  if (total === 1) return 'md:col-span-2 lg:col-span-12';
  if (total === 2) return 'md:col-span-1 lg:col-span-6';
  if (total === 3) {
    if (index === 0) return 'md:col-span-2 lg:col-span-4';
    return 'md:col-span-1 lg:col-span-4';
  }
  if (total === 4) return 'md:col-span-1 lg:col-span-6';
  if (total === 5) {
    if (hasFeaturedFirst && index === 0) return 'md:col-span-2 lg:col-span-12';
    if (!hasFeaturedFirst && index === 0) return 'md:col-span-2 lg:col-span-12';
    return 'md:col-span-1 lg:col-span-6';
  }
  if (total === 6) {
    if (index === 0) return 'md:col-span-2 lg:col-span-7';
    if (index === 1) return 'md:col-span-2 lg:col-span-5';
    return 'md:col-span-1 lg:col-span-6';
  }
  return 'md:col-span-1 lg:col-span-4';
};

/**
 * Extracts accurate DevOps concept chips strictly from a project's existing metadata.
 */
export const getProjectConcepts = (project) => {
  const concepts = [];
  const conceptProject = project.tech
    ? {
        ...project,
        tech: project.tech.filter((technology) => !/\(explored\)$/i.test(technology)),
      }
    : project;
  const haystack = buildSearchText(conceptProject);

  const map = [
    { pattern: /multi-stage|dockerfile|custom image/, label: 'Container Image Build' },
    { pattern: /kubeadm|kubernetes/, label: 'Kubernetes Orchestration' },
    { pattern: /github actions|pipeline|rollout/, label: 'Automated CI/CD Rollout' },
    { pattern: /argo cd|gitops/, label: 'GitOps Synchronization' },
    { pattern: /persistent volume claim|\bpvc\b/, label: 'Persistent Workload Storage' },
    { pattern: /prometheus|grafana|promql/, label: 'Metrics Monitoring & Observability' },
    { pattern: /\bhelm\b/, label: 'Helm-Based Stack Deployment' },
    { pattern: /load balancer|target group/, label: 'Traffic Balancing & Health Checks' },
    { pattern: /security group/, label: 'Network Isolation (Security Groups)' },
    { pattern: /imdsv2/, label: 'EC2 Metadata Hardening (IMDSv2)' },
    { pattern: /elastic ip/, label: 'Static Public Addressing' },
    { pattern: /nginx/, label: 'Reverse Proxy & Static Serving' },
    { pattern: /versioning|lifecycle/, label: 'Object Versioning & Lifecycle' },
    { pattern: /iam|access control|least-privilege/, label: 'IAM & Least Privilege' },
    { pattern: /port mapping|docker networking/, label: 'Container Networking & Ports' },
    { pattern: /backup/, label: 'Cloud Data Backup' },
  ];

  for (const item of map) {
    if (item.pattern.test(haystack)) {
      concepts.push(item.label);
    }
  }

  return concepts.slice(0, 4);
};

/**
 * Builds concise real achievement pills strictly from project data.
 */
export const getProjectAchievements = (project) => {
  if (project.caseStudy) {
    const steps = project.caseStudy.timeline?.length || 0;
    const issues = project.caseStudy.troubleshooting?.length || 0;
    return [
      `${steps} deploy steps`,
      `${issues} issues debugged`,
      project.region || 'AWS EC2',
    ];
  }

  if (project.highlights?.length) {
    return project.highlights.slice(0, 2);
  }

  return project.tech?.slice(0, 2) || [];
};
