import { useId } from 'react';

const ArchitectureDiagram = () => {
  const reactId = useId().replace(/:/g, '');
  const arrowCyan = `${reactId}-arrow-cyan`;
  const arrowBlue = `${reactId}-arrow-blue`;
  const arrowEmerald = `${reactId}-arrow-emerald`;

  return (
    <div className="relative rounded-2xl border border-white/10 bg-[#050a14] p-4 sm:p-6 overflow-x-auto">
      {/* Subtle blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(56,189,248,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <svg
        viewBox="0 0 920 300"
        className="relative z-10 w-full min-w-[660px] h-auto select-none"
        role="img"
        aria-labelledby={`${reactId}-title ${reactId}-desc`}
      >
        <title id={`${reactId}-title`}>
          Laravel Jobs Portal Deployment Architecture on AWS EC2
        </title>
        <desc id={`${reactId}-desc`}>
          Traffic flows from Browser through the Internet into an AWS EC2 Security Group allowing ports 22, 80, and 443. Inside EC2 on Ubuntu 26.04 LTS, Nginx routes PHP requests via php8.2-fpm.sock to PHP-FPM 8.2 and Laravel 9, which connects to MySQL 8.4 using a dedicated database user.
        </desc>

        <defs>
          <marker
            id={arrowCyan}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#06b6d4" />
          </marker>
          <marker
            id={arrowBlue}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6" />
          </marker>
          <marker
            id={arrowEmerald}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
          </marker>
        </defs>

        {/* Browser */}
        <g>
          <rect
            x="16"
            y="108"
            width="112"
            height="76"
            rx="14"
            fill="#0b1322"
            stroke="rgba(148,163,184,0.35)"
            strokeWidth="1.4"
          />
          <text
            x="72"
            y="141"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="13"
            fontWeight="700"
            fontFamily="Space Grotesk, sans-serif"
          >
            Browser
          </text>
          <text
            x="72"
            y="161"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="10"
            fontFamily="Fira Code, monospace"
          >
            HTTP / HTTPS
          </text>
        </g>

        {/* Arrow Browser -> Internet */}
        <line
          x1="128"
          y1="146"
          x2="168"
          y2="146"
          stroke="#3b82f6"
          strokeWidth="2"
          markerEnd={`url(#${arrowBlue})`}
        />

        {/* Internet */}
        <g>
          <rect
            x="174"
            y="108"
            width="106"
            height="76"
            rx="14"
            fill="#0b1322"
            stroke="rgba(59,130,246,0.45)"
            strokeWidth="1.4"
          />
          <text
            x="227"
            y="141"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="13"
            fontWeight="700"
            fontFamily="Space Grotesk, sans-serif"
          >
            Internet
          </text>
          <text
            x="227"
            y="161"
            textAnchor="middle"
            fill="#93c5fd"
            fontSize="10"
            fontFamily="Fira Code, monospace"
          >
            Public Traffic
          </text>
        </g>

        {/* Arrow Internet -> Security Group / EC2 */}
        <line
          x1="280"
          y1="146"
          x2="326"
          y2="146"
          stroke="#06b6d4"
          strokeWidth="2"
          markerEnd={`url(#${arrowCyan})`}
        />
        <text
          x="303"
          y="134"
          textAnchor="middle"
          fill="#67e8f9"
          fontSize="10"
          fontWeight="600"
          fontFamily="Fira Code, monospace"
        >
          :80
        </text>

        {/* Security Group Boundary around EC2 */}
        <rect
          x="332"
          y="20"
          width="572"
          height="260"
          rx="20"
          fill="rgba(6,182,212,0.03)"
          stroke="#06b6d4"
          strokeOpacity="0.6"
          strokeWidth="1.6"
          strokeDasharray="6 5"
        />
        <rect
          x="348"
          y="9"
          width="274"
          height="22"
          rx="8"
          fill="#050a14"
          stroke="rgba(6,182,212,0.35)"
          strokeWidth="1"
        />
        <text
          x="360"
          y="24"
          fill="#67e8f9"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Fira Code, monospace"
        >
          Security Group (Inbound: 22, 80, 443)
        </text>

        {/* EC2 Instance Container */}
        <rect
          x="354"
          y="46"
          width="528"
          height="214"
          rx="16"
          fill="#08111f"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.4"
        />
        <text
          x="372"
          y="72"
          fill="#f1f5f9"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Space Grotesk, sans-serif"
        >
          AWS EC2 · ap-southeast-2 · Ubuntu 26.04 LTS
        </text>
        <text
          x="864"
          y="72"
          textAnchor="end"
          fill="#6ee7b7"
          fontSize="10"
          fontFamily="Fira Code, monospace"
        >
          /var/www (www-data)
        </text>

        {/* Nginx */}
        <g>
          <rect
            x="374"
            y="102"
            width="104"
            height="86"
            rx="12"
            fill="#0d192b"
            stroke="#06b6d4"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <text
            x="426"
            y="135"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="13"
            fontWeight="700"
            fontFamily="Space Grotesk, sans-serif"
          >
            Nginx
          </text>
          <text
            x="426"
            y="154"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="9.5"
            fontFamily="Fira Code, monospace"
          >
            :80 · /public
          </text>
          <text
            x="426"
            y="171"
            textAnchor="middle"
            fill="#67e8f9"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="Fira Code, monospace"
          >
            try_files
          </text>
        </g>

        {/* Arrow Nginx -> PHP-FPM */}
        <line
          x1="478"
          y1="145"
          x2="514"
          y2="145"
          stroke="#06b6d4"
          strokeWidth="2"
          markerEnd={`url(#${arrowCyan})`}
        />
        <text
          x="496"
          y="133"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="9"
          fontFamily="Fira Code, monospace"
        >
          .sock
        </text>

        {/* PHP-FPM */}
        <g>
          <rect
            x="520"
            y="102"
            width="106"
            height="86"
            rx="12"
            fill="#0d192b"
            stroke="#3b82f6"
            strokeOpacity="0.75"
            strokeWidth="1.5"
          />
          <text
            x="573"
            y="135"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="13"
            fontWeight="700"
            fontFamily="Space Grotesk, sans-serif"
          >
            PHP-FPM
          </text>
          <text
            x="573"
            y="154"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="9.5"
            fontFamily="Fira Code, monospace"
          >
            PHP 8.2
          </text>
          <text
            x="573"
            y="171"
            textAnchor="middle"
            fill="#93c5fd"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="Fira Code, monospace"
          >
            Sury repo
          </text>
        </g>

        {/* Arrow PHP-FPM -> Laravel */}
        <line
          x1="626"
          y1="145"
          x2="656"
          y2="145"
          stroke="#3b82f6"
          strokeWidth="2"
          markerEnd={`url(#${arrowBlue})`}
        />

        {/* Laravel */}
        <g>
          <rect
            x="662"
            y="102"
            width="92"
            height="86"
            rx="12"
            fill="#0d192b"
            stroke="#10b981"
            strokeOpacity="0.75"
            strokeWidth="1.5"
          />
          <text
            x="708"
            y="135"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="13"
            fontWeight="700"
            fontFamily="Space Grotesk, sans-serif"
          >
            Laravel 9
          </text>
          <text
            x="708"
            y="154"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="9.5"
            fontFamily="Fira Code, monospace"
          >
            Jobs Portal
          </text>
          <text
            x="708"
            y="171"
            textAnchor="middle"
            fill="#6ee7b7"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="Fira Code, monospace"
          >
            .env + 775
          </text>
        </g>

        {/* Arrow Laravel -> MySQL */}
        <line
          x1="754"
          y1="145"
          x2="780"
          y2="145"
          stroke="#10b981"
          strokeWidth="2"
          markerEnd={`url(#${arrowEmerald})`}
        />

        {/* MySQL */}
        <g>
          <rect
            x="786"
            y="102"
            width="82"
            height="86"
            rx="12"
            fill="#0d192b"
            stroke="#06b6d4"
            strokeOpacity="0.7"
            strokeWidth="1.5"
          />
          <text
            x="827"
            y="135"
            textAnchor="middle"
            fill="#f8fafc"
            fontSize="13"
            fontWeight="700"
            fontFamily="Space Grotesk, sans-serif"
          >
            MySQL
          </text>
          <text
            x="827"
            y="154"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="9.5"
            fontFamily="Fira Code, monospace"
          >
            v8.4
          </text>
          <text
            x="827"
            y="171"
            textAnchor="middle"
            fill="#67e8f9"
            fontSize="9.5"
            fontWeight="600"
            fontFamily="Fira Code, monospace"
          >
            Least-priv
          </text>
        </g>

        {/* Bottom Legend inside EC2 */}
        <rect
          x="374"
          y="214"
          width="494"
          height="28"
          rx="8"
          fill="#060c18"
          stroke="rgba(255,255,255,0.06)"
        />
        <circle cx="389" cy="228" r="3" fill="#10b981" />
        <text
          x="400"
          y="231.5"
          fill="#94a3b8"
          fontSize="9.5"
          fontFamily="Fira Code, monospace"
        >
          Deployed manually over SSH · git clone · no root DB user · default Nginx site removed
        </text>
      </svg>
    </div>
  );
};

export default ArchitectureDiagram;
