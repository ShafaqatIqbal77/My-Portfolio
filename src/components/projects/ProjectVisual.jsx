import { useId } from 'react';
import { motion } from 'framer-motion';
import {
  Container,
  Server,
  ShieldCheck,
  HardDrive,
  GitBranch,
  Database,
  Globe,
  Lock,
  Layers,
  Terminal,
  Cpu,
  CheckCircle2,
} from 'lucide-react';
import { getProjectVisualMeta, ACCENT_STYLES } from './projectMeta';

const FlowLine = ({ x1, y1, x2, y2, color = '#06b6d4', animated = true }) => (
  <g>
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke={color}
      strokeOpacity="0.28"
      strokeWidth="1.5"
    />
    {animated ? (
      <motion.line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth="2"
        strokeDasharray="6 10"
        strokeLinecap="round"
        animate={{ strokeDashoffset: [32, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
      />
    ) : (
      <line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={color}
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
    )}
  </g>
);

const CicdK8sScene = ({ idPrefix }) => (
  <div className="relative w-full h-full flex flex-col justify-center px-3 sm:px-5 py-3">
    <svg
      viewBox="0 0 460 156"
      className="w-full h-full max-h-[168px] overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-cicd-g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Connector lines */}
      <FlowLine x1="94" y1="68" x2="124" y2="68" color="#10b981" />
      <FlowLine x1="208" y1="68" x2="238" y2="68" color="#06b6d4" />
      <FlowLine x1="322" y1="68" x2="352" y2="44" color="#3b82f6" />
      <FlowLine x1="322" y1="68" x2="352" y2="96" color="#10b981" />

      {/* Stage 1: Git Push */}
      <rect x="10" y="40" width="84" height="56" rx="10" fill="#0b1220" stroke="#10b981" strokeOpacity="0.5" strokeWidth="1.2" />
      <text x="52" y="64" textAnchor="middle" fill="#e2e8f0" fontSize="10.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">git push</text>
      <text x="52" y="80" textAnchor="middle" fill="#6ee7b7" fontSize="9" fontFamily="Fira Code, monospace">main</text>

      {/* Stage 2: GitHub Actions */}
      <rect x="124" y="40" width="84" height="56" rx="10" fill={`url(#${idPrefix}-cicd-g)`} stroke="#06b6d4" strokeOpacity="0.6" strokeWidth="1.2" />
      <text x="166" y="63" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700" fontFamily="Space Grotesk, sans-serif">GH Actions</text>
      <text x="166" y="79" textAnchor="middle" fill="#67e8f9" fontSize="8.5" fontFamily="Fira Code, monospace">multi-stage</text>

      {/* Stage 3: Docker Hub */}
      <rect x="238" y="40" width="84" height="56" rx="10" fill="#0b1220" stroke="#3b82f6" strokeOpacity="0.6" strokeWidth="1.2" />
      <text x="280" y="63" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="700" fontFamily="Space Grotesk, sans-serif">Docker Hub</text>
      <text x="280" y="79" textAnchor="middle" fill="#93c5fd" fontSize="8.5" fontFamily="Fira Code, monospace">image push</text>

      {/* Cluster Container */}
      <rect x="344" y="10" width="108" height="122" rx="12" fill="#08121f" stroke="#10b981" strokeOpacity="0.45" strokeDasharray="4 3" strokeWidth="1.2" />
      <text x="398" y="24" textAnchor="middle" fill="#6ee7b7" fontSize="7.5" fontWeight="600" fontFamily="Fira Code, monospace">kubeadm · 2 nodes</text>

      {/* Node 1 */}
      <rect x="354" y="32" width="88" height="38" rx="8" fill="#0e1b2d" stroke="#3b82f6" strokeOpacity="0.65" strokeWidth="1" />
      <circle cx="366" cy="51" r="3" fill="#10b981" />
      <text x="404" y="49" textAnchor="middle" fill="#f1f5f9" fontSize="9.5" fontWeight="600" fontFamily="Space Grotesk, sans-serif">EC2 Node 1</text>
      <text x="404" y="61" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="Fira Code, monospace">nginx pod</text>

      {/* Node 2 */}
      <rect x="354" y="80" width="88" height="38" rx="8" fill="#0e1b2d" stroke="#10b981" strokeOpacity="0.65" strokeWidth="1" />
      <circle cx="366" cy="99" r="3" fill="#10b981" />
      <text x="404" y="97" textAnchor="middle" fill="#f1f5f9" fontSize="9.5" fontWeight="600" fontFamily="Space Grotesk, sans-serif">EC2 Node 2</text>
      <text x="404" y="109" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="Fira Code, monospace">rollout ready</text>

      {/* Footer pipeline bar */}
      <rect x="10" y="114" width="312" height="20" rx="6" fill="#091322" stroke="rgba(255,255,255,0.08)" />
      <circle cx="24" cy="124" r="2.6" fill="#10b981" />
      <text x="34" y="127" fill="#94a3b8" fontSize="8.2" fontFamily="Fira Code, monospace">build → push → kubectl rollout on main</text>
    </svg>
  </div>
);

const KubernetesMonitoringScene = ({ idPrefix }) => (
  <div className="relative w-full h-full flex items-center justify-center px-2 sm:px-4 py-3">
    <svg
      viewBox="0 0 560 190"
      className="w-full h-full max-h-[190px] overflow-visible"
      role="img"
      aria-label="GitHub manifests flow through Argo CD to a Kubernetes MERN deployment with Prometheus and Grafana monitoring"
    >
      <defs>
        <marker id={`${idPrefix}-gitops-flow-arrow`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#22d3ee" />
        </marker>
      </defs>
      <g fill="none" stroke="#22d3ee" strokeWidth="1.5" markerEnd={`url(#${idPrefix}-gitops-flow-arrow)`}>
        <path d="M 96 81 H 120" />
        <path d="M 208 81 H 230" />
        <path d="M 414 81 H 436" />
      </g>
      <g fontFamily="Fira Code, monospace" textAnchor="middle">
        <rect x="10" y="52" width="86" height="58" rx="10" fill="#0b1322" stroke="#64748b" />
        <text x="53" y="77" fill="#f1f5f9" fontSize="10" fontWeight="700">GitHub</text>
        <text x="53" y="94" fill="#94a3b8" fontSize="8">Manifests</text>

        <rect x="120" y="52" width="88" height="58" rx="10" fill="#0b1322" stroke="#22d3ee" strokeOpacity=".7" />
        <text x="164" y="77" fill="#f1f5f9" fontSize="10" fontWeight="700">Argo CD</text>
        <text x="164" y="94" fill="#67e8f9" fontSize="8">GitOps sync</text>

        <rect x="230" y="24" width="184" height="130" rx="13" fill="#07111f" stroke="#10b981" strokeDasharray="5 4" />
        <text x="322" y="42" fill="#6ee7b7" fontSize="8.5" fontWeight="700">AWS EC2 · Ubuntu · Kubernetes</text>
        <rect x="244" y="54" width="156" height="38" rx="8" fill="#0d192b" stroke="#3b82f6" strokeOpacity=".65" />
        <text x="322" y="71" fill="#f1f5f9" fontSize="9" fontWeight="700">MERN Deployments + Services</text>
        <text x="322" y="84" fill="#94a3b8" fontSize="7.5">Replica management</text>
        <rect x="244" y="103" width="156" height="36" rx="8" fill="#0d192b" stroke="#10b981" strokeOpacity=".65" />
        <text x="322" y="119" fill="#f1f5f9" fontSize="8.5" fontWeight="700">MongoDB · PVC</text>
        <text x="322" y="132" fill="#6ee7b7" fontSize="7.5">Persistent storage</text>

        <rect x="436" y="42" width="112" height="78" rx="10" fill="#0b1322" stroke="#a78bfa" strokeOpacity=".7" />
        <text x="492" y="65" fill="#c4b5fd" fontSize="9" fontWeight="700">Prometheus</text>
        <text x="492" y="82" fill="#e2e8f0" fontSize="8">PromQL metrics</text>
        <text x="492" y="101" fill="#93c5fd" fontSize="9" fontWeight="700">Grafana</text>
      </g>
      <text x="280" y="176" textAnchor="middle" fill="#64748b" fontSize="8" fontFamily="Fira Code, monospace">
        Helm monitoring stack · CPU / memory visibility
      </text>
    </svg>
  </div>
);

const Ec2LempScene = ({ idPrefix }) => (
  <div className="relative w-full h-full flex flex-col justify-center px-3 sm:px-5 py-3">
    <svg
      viewBox="0 0 540 176"
      className="w-full h-full max-h-[195px] overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${idPrefix}-ec2-bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.04" />
        </linearGradient>
      </defs>

      {/* Outer Client */}
      <rect x="8" y="64" width="76" height="58" rx="10" fill="#0b1220" stroke="#06b6d4" strokeOpacity="0.55" strokeWidth="1.2" />
      <text x="46" y="89" textAnchor="middle" fill="#f1f5f9" fontSize="10.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">Client</text>
      <text x="46" y="106" textAnchor="middle" fill="#67e8f9" fontSize="8.5" fontFamily="Fira Code, monospace">:80 / :443</text>

      <FlowLine x1="84" y1="93" x2="122" y2="93" color="#06b6d4" />

      {/* Security Group Frame */}
      <rect x="116" y="14" width="414" height="148" rx="14" fill={`url(#${idPrefix}-ec2-bg)`} stroke="#06b6d4" strokeOpacity="0.45" strokeDasharray="6 4" strokeWidth="1.3" />
      <rect x="130" y="6" width="188" height="16" rx="5" fill="#060c18" stroke="#06b6d4" strokeOpacity="0.4" />
      <text x="224" y="17" textAnchor="middle" fill="#67e8f9" fontSize="8" fontWeight="600" fontFamily="Fira Code, monospace">SG Inbound: 22, 80, 443</text>

      {/* EC2 Sub-header */}
      <text x="134" y="42" fill="#e2e8f0" fontSize="9.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">AWS EC2 · Ubuntu 26.04 LTS</text>
      <text x="514" y="42" textAnchor="end" fill="#6ee7b7" fontSize="8.2" fontFamily="Fira Code, monospace">ap-southeast-2</text>

      {/* Inner nodes */}
      {[
        { x: 134, title: 'Nginx', sub: '/public', stroke: '#06b6d4' },
        { x: 234, title: 'PHP-FPM', sub: 'v8.2 .sock', stroke: '#3b82f6' },
        { x: 334, title: 'Laravel 9', sub: '/var/www', stroke: '#10b981' },
        { x: 434, title: 'MySQL', sub: 'v8.4', stroke: '#06b6d4' },
      ].map((node, i, arr) => (
        <g key={node.title}>
          <rect
            x={node.x}
            y="62"
            width="80"
            height="62"
            rx="10"
            fill="#0b1323"
            stroke={node.stroke}
            strokeOpacity="0.65"
            strokeWidth="1.2"
          />
          <text x={node.x + 40} y="89" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            {node.title}
          </text>
          <text x={node.x + 40} y="106" textAnchor="middle" fill="#94a3b8" fontSize="8.2" fontFamily="Fira Code, monospace">
            {node.sub}
          </text>
          {i < arr.length - 1 && (
            <FlowLine x1={node.x + 80} y1="93" x2={node.x + 100} y2="93" color={node.stroke} />
          )}
        </g>
      ))}

      {/* Bottom status bar */}
      <rect x="134" y="136" width="380" height="16" rx="5" fill="#070f1d" stroke="rgba(255,255,255,0.06)" />
      <circle cx="145" cy="144" r="2.4" fill="#10b981" />
      <text x="154" y="147" fill="#94a3b8" fontSize="7.8" fontFamily="Fira Code, monospace">www-data (775) · packages.sury.org · least-privilege DB user</text>
    </svg>
  </div>
);

const AlbScene = () => (
  <div className="relative w-full h-full flex flex-col justify-center px-3 sm:px-5 py-3">
    <svg viewBox="0 0 460 156" className="w-full h-full max-h-[168px] overflow-visible" aria-hidden="true">
      <FlowLine x1="86" y1="78" x2="122" y2="78" color="#3b82f6" />
      <FlowLine x1="214" y1="78" x2="246" y2="78" color="#06b6d4" />
      <FlowLine x1="316" y1="78" x2="348" y2="46" color="#10b981" />
      <FlowLine x1="316" y1="78" x2="348" y2="110" color="#10b981" />

      {/* Internet */}
      <rect x="12" y="50" width="74" height="56" rx="10" fill="#0b1220" stroke="#3b82f6" strokeOpacity="0.55" strokeWidth="1.2" />
      <text x="49" y="75" textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="700" fontFamily="Space Grotesk, sans-serif">Traffic</text>
      <text x="49" y="90" textAnchor="middle" fill="#93c5fd" fontSize="8" fontFamily="Fira Code, monospace">HTTP</text>

      {/* ALB */}
      <rect x="122" y="42" width="92" height="72" rx="12" fill="#0d1b31" stroke="#3b82f6" strokeOpacity="0.7" strokeWidth="1.3" />
      <text x="168" y="70" textAnchor="middle" fill="#f8fafc" fontSize="11.5" fontWeight="700" fontFamily="Space Grotesk, sans-serif">AWS ALB</text>
      <text x="168" y="86" textAnchor="middle" fill="#67e8f9" fontSize="8" fontFamily="Fira Code, monospace">ALB Sec Group</text>
      <text x="168" y="100" textAnchor="middle" fill="#94a3b8" fontSize="7.4" fontFamily="Fira Code, monospace">ap-southeast-2</text>

      {/* Target Group */}
      <rect x="246" y="52" width="70" height="52" rx="10" fill="#091526" stroke="#06b6d4" strokeOpacity="0.6" strokeWidth="1.2" />
      <text x="281" y="74" textAnchor="middle" fill="#f1f5f9" fontSize="9.2" fontWeight="700" fontFamily="Space Grotesk, sans-serif">Target</text>
      <text x="281" y="88" textAnchor="middle" fill="#6ee7b7" fontSize="7.8" fontFamily="Fira Code, monospace">health OK</text>

      {/* Web SG */}
      <rect x="338" y="14" width="110" height="128" rx="12" fill="#08121f" stroke="#06b6d4" strokeOpacity="0.4" strokeDasharray="5 4" />
      <text x="393" y="26" textAnchor="middle" fill="#93c5fd" fontSize="7.4" fontFamily="Fira Code, monospace">Web Servers SG</text>

      {/* EC2 1 */}
      <rect x="348" y="34" width="90" height="40" rx="8" fill="#0e1b2d" stroke="#10b981" strokeOpacity="0.65" />
      <circle cx="360" cy="54" r="3" fill="#10b981" />
      <text x="398" y="51" textAnchor="middle" fill="#f1f5f9" fontSize="9.5" fontWeight="600" fontFamily="Space Grotesk, sans-serif">EC2 #1</text>
      <text x="398" y="64" textAnchor="middle" fill="#6ee7b7" fontSize="7.4" fontFamily="Fira Code, monospace">healthy</text>

      {/* EC2 2 */}
      <rect x="348" y="90" width="90" height="40" rx="8" fill="#0e1b2d" stroke="#10b981" strokeOpacity="0.65" />
      <circle cx="360" cy="110" r="3" fill="#10b981" />
      <text x="398" y="107" textAnchor="middle" fill="#f1f5f9" fontSize="9.5" fontWeight="600" fontFamily="Space Grotesk, sans-serif">EC2 #2</text>
      <text x="398" y="120" textAnchor="middle" fill="#6ee7b7" fontSize="7.4" fontFamily="Fira Code, monospace">healthy</text>
    </svg>
  </div>
);

const HardeningScene = () => (
  <div className="relative w-full h-full flex flex-col justify-center px-4 sm:px-6 py-3">
    <div className="rounded-xl border border-emerald-400/25 bg-[#07101c]/90 p-3.5 sm:p-4 font-code text-[11px] space-y-2 shadow-inner">
      <div className="flex items-center justify-between text-slate-400 border-b border-white/10 pb-2">
        <span className="flex items-center gap-1.5 text-emerald-300">
          <Terminal size={12} />
          ubuntu@ec2-hardened:~$
        </span>
        <span className="text-[10px] text-slate-400">audit.sh</span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-slate-300 flex items-center gap-1.5">
          <Lock size={11} className="text-emerald-400 shrink-0" />
          IMDSv2 Metadata
        </span>
        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 text-[10px]">
          REQUIRED
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-slate-300 flex items-center gap-1.5">
          <Globe size={11} className="text-cyan-400 shrink-0" />
          Elastic IP
        </span>
        <span className="px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-400/25 text-[10px]">
          ASSOCIATED
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className="text-slate-300 flex items-center gap-1.5">
          <Server size={11} className="text-sky-400 shrink-0" />
          Nginx Static Site
        </span>
        <span className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-400/25 text-[10px]">
          ACTIVE
        </span>
      </div>
    </div>
  </div>
);

const S3Scene = () => (
  <div className="relative w-full h-full flex items-center justify-center px-4 sm:px-6 py-3">
    <div className="w-full max-w-[380px] grid grid-cols-[auto_1fr] items-center gap-3 sm:gap-4">
      {/* IAM Gate */}
      <div className="flex flex-col items-center gap-1.5 rounded-xl border border-sky-400/35 bg-[#0b1526]/95 px-3 py-3.5 text-sky-300">
        <ShieldCheck size={22} />
        <span className="text-[10px] font-code font-medium tracking-wide">AWS IAM</span>
        <span className="text-[8.5px] font-code text-slate-400">access ctrl</span>
      </div>

      {/* S3 Bucket Stack */}
      <div className="rounded-xl border border-cyan-400/30 bg-[#081322]/90 p-3 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-code text-cyan-300">
          <span className="flex items-center gap-1.5">
            <HardDrive size={12} />
            s3://cloud-storage
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-[9.5px] font-code">
          {[
            { icon: Layers, label: 'Versioning' },
            { icon: GitBranch, label: 'Lifecycle' },
            { icon: Lock, label: 'Permissions' },
            { icon: Database, label: 'Data Backup' },
          ].map(({ icon: ItemIcon, label }) => (
            <div
              key={label}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1.5 text-slate-200"
            >
              <ItemIcon size={10} className="text-sky-300 shrink-0" />
              <span className="truncate">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const DockerAppScene = () => (
  <div className="relative w-full h-full flex items-center justify-center px-4 sm:px-6 py-3">
    <div className="w-full max-w-[390px] space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1 rounded-xl border border-cyan-400/30 bg-[#091525]/90 px-3 py-2 text-center">
          <span className="block text-[10px] font-code text-cyan-300 font-semibold">Dockerfile</span>
          <span className="block text-[8.5px] font-code text-slate-400">custom build</span>
        </div>
        <span className="text-cyan-400 font-code text-xs">→</span>
        <div className="flex-1 rounded-xl border border-sky-400/30 bg-[#091525]/90 px-3 py-2 text-center">
          <span className="block text-[10px] font-code text-sky-300 font-semibold">Docker Image</span>
          <span className="block text-[8.5px] font-code text-slate-400">packaged app</span>
        </div>
      </div>

      {/* Container Network */}
      <div className="rounded-xl border border-dashed border-cyan-400/40 bg-[#07101d]/85 p-2.5">
        <div className="flex items-center justify-between text-[9px] font-code text-slate-400 mb-2">
          <span className="flex items-center gap-1 text-cyan-300">
            <Container size={11} />
            docker-network · linux
          </span>
          <span className="text-emerald-300">port mapping</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/10 bg-[#0d192b] px-2.5 py-2 flex items-center gap-2">
            <Globe size={13} className="text-cyan-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-[10px] font-semibold text-slate-100 leading-tight">Nginx</p>
              <p className="text-[8.5px] font-code text-slate-400">web proxy</p>
            </div>
          </div>
          <div className="rounded-lg border border-white/10 bg-[#0d192b] px-2.5 py-2 flex items-center gap-2">
            <Cpu size={13} className="text-emerald-400 shrink-0" />
            <div className="min-w-0">
              <p className="text-[10px] font-semibold text-slate-100 leading-tight">Node.js</p>
              <p className="text-[8.5px] font-code text-slate-400">app runtime</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const GenericScene = ({ project }) => (
  <div className="relative w-full h-full flex items-center justify-center gap-4 px-5">
    <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-400/25 text-cyan-300">
      <Server size={26} />
    </div>
    <span className="font-code text-xs text-slate-500">→</span>
    <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-400/25 text-emerald-300">
      <CheckCircle2 size={26} />
    </div>
    <span className="sr-only">{project.title}</span>
  </div>
);

const ProjectVisual = ({ project, className = '', showHeader = true }) => {
  const reactId = useId().replace(/:/g, '');
  const meta = getProjectVisualMeta(project);
  const accent = ACCENT_STYLES[meta.accent] || ACCENT_STYLES.cyan;

  const renderScene = () => {
    switch (meta.type) {
      case 'cicd-k8s':
        return <CicdK8sScene idPrefix={reactId} />;
      case 'kubernetes-monitoring':
        return <KubernetesMonitoringScene idPrefix={reactId} />;
      case 'ec2-lemp':
        return <Ec2LempScene idPrefix={reactId} />;
      case 'alb':
        return <AlbScene />;
      case 'hardening':
        return <HardeningScene />;
      case 's3':
        return <S3Scene />;
      case 'docker-app':
        return <DockerAppScene />;
      default:
        return <GenericScene project={project} />;
    }
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#040812] flex flex-col ${className}`}
    >
      {/* Blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Radial ambient glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 -right-12 w-56 h-56 rounded-full bg-gradient-radial blur-3xl opacity-70 ${accent.glow}`}
        style={{
          background: `radial-gradient(circle, ${accent.spot} 0%, transparent 70%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#070d18] to-transparent"
      />

      {/* Terminal top bar */}
      {showHeader && (
        <div className="relative z-10 flex items-center justify-between gap-2 px-3.5 py-2 border-b border-white/[0.06] bg-white/[0.02]">
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2 h-2 rounded-full bg-rose-400/70" />
            <span className="w-2 h-2 rounded-full bg-amber-400/70" />
            <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
          </div>
          <span className="font-code text-[10px] text-slate-400 truncate">
            {meta.label}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full text-[9px] font-code font-medium border shrink-0 ${accent.softBg} ${accent.softBorder} ${accent.text}`}
          >
            {meta.badgeText}
          </span>
        </div>
      )}

      {/* Scene */}
      <div className="relative z-10 flex-1 min-h-0 flex items-center justify-center">
        {renderScene()}
      </div>
    </div>
  );
};

export default ProjectVisual;
