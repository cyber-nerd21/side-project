// All planes share the same projection and a rounded, bevelled edge.
const face = "M-167 -16 -32 -91 Q0 -108 32 -91 L167 -16 Q196 0 167 16 L32 91 Q0 108 -32 91 L-167 16 Q-196 0 -167 -16Z";
const wall = "M-181.5 0 V41 Q-181.5 49 -167 57 L-32 132 Q0 149 32 132 L167 57 Q181.5 49 181.5 41 V0Z";
const rim = "M-181.5 0 Q-181.5 8 -167 16 L-32 91 Q0 108 32 91 L167 16 Q181.5 8 181.5 0";

function Materials() {
  return (
    <defs>
      <linearGradient id="porcelain" x2=".38" y2="1">
        <stop stopColor="white" />
        <stop offset=".5" stopColor="#f8faff" />
        <stop offset="1" stopColor="#d9e3ff" />
      </linearGradient>
      <linearGradient id="sapphire" x1=".08" y1=".86" x2=".87" y2=".05">
        <stop stopColor="#3341ef" />
        <stop offset=".38" stopColor="#565bff" />
        <stop offset=".75" stopColor="#8d92ff" />
        <stop offset="1" stopColor="#c5d6ff" />
      </linearGradient>
      <linearGradient id="blueWall">
        <stop stopColor="#6a64ff" />
        <stop offset=".03" stopColor="#959aff" />
        <stop offset=".1" stopColor="#5b62fe" />
        <stop offset=".43" stopColor="#4334de" />
        <stop offset=".49" stopColor="#4f40f4" />
        <stop offset=".56" stopColor="#1e13b1" />
        <stop offset=".91" stopColor="#3929ed" />
        <stop offset=".98" stopColor="#6755ff" />
        <stop offset="1" stopColor="#5046f3" />
      </linearGradient>
      <linearGradient id="glassWall">
        <stop stopColor="#8a9cf5" />
        <stop offset=".025" stopColor="#ebffff" />
        <stop offset=".08" stopColor="#c5d2ff" />
        <stop offset=".38" stopColor="#a0b4ff" />
        <stop offset=".49" stopColor="#d6f3ff" />
        <stop offset=".56" stopColor="#8594f1" />
        <stop offset=".84" stopColor="#6376ec" />
        <stop offset=".98" stopColor="#bfceff" />
        <stop offset="1" stopColor="#8b9afa" />
      </linearGradient>
      <linearGradient id="glint" x1="0" y1="0" x2="1" y2=".22">
        <stop stopColor="#fff" stopOpacity="0" />
        <stop offset=".35" stopColor="#fff" stopOpacity=".06" />
        <stop offset=".4" stopColor="#fff" stopOpacity=".24" />
        <stop offset=".58" stopColor="#fff" stopOpacity="0" />
        <stop offset=".8" stopColor="#fff" stopOpacity=".26" />
        <stop offset=".82" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="front" x2=".3" y2="1">
        <stop stopColor="#a4b9ff" />
        <stop offset=".44" stopColor="#6c7fff" />
        <stop offset="1" stopColor="#3943f3" />
      </linearGradient>
      <linearGradient id="right" x2=".7" y2="1">
        <stop stopColor="#655bff" />
        <stop offset="1" stopColor="#2722c5" />
      </linearGradient>
      <linearGradient id="top" x2="1" y2=".4">
        <stop stopColor="#d3e7ff" />
        <stop offset="1" stopColor="#8196ff" />
      </linearGradient>
      <radialGradient id="cast">
        <stop stopColor="#4343c5" stopOpacity=".45" />
        <stop offset=".53" stopColor="#4b47d4" stopOpacity=".19" />
        <stop offset="1" stopColor="#5464da" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="fade">
        <stop stopColor="white" />
        <stop offset=".56" stopColor="white" stopOpacity=".8" />
        <stop offset="1" stopColor="white" stopOpacity="0" />
      </radialGradient>
      <mask id="gridFade">
        <ellipse cx="380" cy="326" rx="498" ry="374" fill="url(#fade)" />
      </mask>
      <pattern id="lattice" patternUnits="userSpaceOnUse" width="90" height="50">
        <path d="M0 0 90 50M0 50 90 0" stroke="#8794f0" strokeWidth=".8" opacity=".45" />
        <circle cx="45" cy="25" r="1.5" fill="#8794f0" opacity=".6" />
      </pattern>
      <pattern id="ridges" width="5" height="1" patternUnits="userSpaceOnUse">
        <path d="M0 0V1" stroke="#fff" strokeWidth="1.6" />
      </pattern>
      <g id="podium">
        <path d={wall} fill="url(#glassWall)" stroke="#8e9eeb" />
        <path d={rim} transform="translate(0 36)" fill="none" stroke="#fff" strokeWidth="2" opacity=".6" />
        <path d={face} fill="url(#porcelain)" stroke="#fff" strokeWidth="5" />
        <path d={face} transform="scale(.94)" fill="none" stroke="#bbc8ff" strokeWidth="1.8" />
      </g>
    </defs>
  );
}

function Plate({ blue = false }: { blue?: boolean }) {
  return (
    <g>
      <path d={wall} fill={blue ? "url(#blueWall)" : "url(#glassWall)"} />
      <path d={wall} fill="url(#ridges)" opacity={blue ? ".17" : ".5"} />
      <path d={wall} fill="url(#glint)" opacity=".55" />
      <path d={rim} transform="translate(0 40)" fill="none" stroke={blue ? "#747dfe" : "#e8fbff"} strokeWidth="2" />
      <path d={face} fill={blue ? "url(#sapphire)" : "url(#porcelain)"} stroke="#fff" strokeWidth="2" />
      <path d={face} transform="scale(.964)" fill="none" stroke={blue ? "#ddfaff" : "#97aaff"} opacity=".72" />
      <path d={rim} fill="none" stroke="#fff" strokeWidth="2.4" />
      <g transform="matrix(1 -.555 0 1 112 67)">
        <rect width="42" height="11" rx="5" fill="#171492" opacity=".32" />
        {[6, 16, 26, 36].map((x) => <circle key={x} cx={x} cy="5.5" r="2.5" fill={x > 28 ? "#969bff" : "#cfffff"} />)}
      </g>
    </g>
  );
}

function Core() {
  return (
    <g transform="translate(380 236)">
      <g className="core">
        <ellipse cy="207" rx="224" ry="98" fill="url(#cast)" />
        <g transform="translate(0 141)">
          <Plate />
          <path d={face} transform="scale(.91)" fill="#5952dc" opacity=".24" />
        </g>
        <g transform="translate(0 71)">
          <g className="middle-plate">
            <Plate blue />
            <path d={face} transform="scale(.93)" fill="#3430d0" opacity=".72" />
          </g>
        </g>
        <g className="top-plate">
          <Plate blue />
          <path d={face} fill="url(#glint)" opacity=".66" />
          <path d="M-134 -10 -30 -68Q0 -84 30 -68L134 -10" stroke="#fff" opacity=".25" fill="none" />
          <g className="erp-type" transform="scale(1 .84)" textAnchor="middle">
            <text y="31" opacity=".38" fill="#2417ce">ERP</text>
            <text y="28" fill="#bac7ff">ERP</text>
            <text y="24" fill="white">ERP</text>
          </g>
        </g>
      </g>
    </g>
  );
}

function Column({ x, y, height }: { x: number; y: number; height: number }) {
  return (
    <g transform={`translate(${x} ${y - height})`} strokeLinejoin="round" strokeWidth="1">
      <path d={`M-14 0 0 8v${height}l-14 -8Z`} stroke="#667bff" fill="url(#front)" />
      <path d={`M0 8 14 0v${height}l-14 8Z`} stroke="#554deb" fill="url(#right)" />
      <path d="M-14 0 0 -8 14 0 0 8Z" stroke="#becfff" fill="url(#top)" />
    </g>
  );
}

function Sales() {
  return (
    <g>
      <Column x={-33} y={4} height={26} />
      <Column x={0} y={7} height={48} />
      <Column x={33} y={-6} height={65} />
      <path d="M-54 -45 -27 -62 -14 -56 18 -86 M3 -85 18 -86 17 -70"
        fill="none" stroke="#4744ee" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Stock() {
  return (
    <g strokeLinejoin="round" stroke="#dde6ff" strokeWidth="1.4">
      <path d="M-48 -61 0 -35V18L-48 -8Z" fill="url(#front)" />
      <path d="M48 -61 0 -35V18L48 -8Z" fill="url(#right)" />
      <path d="M-48 -61 0 -87 48 -61 0 -35Z" fill="url(#top)" />
      <path d="M-30 -71 18 -45V-24L30 -31V-51L-18 -77Z" fill="#f8fbff" opacity=".86" />
      <path d="M-38 -21 -22 -12" stroke="white" strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}

function Finance() {
  return (
    <g>
      {[-8, -23, -38].map((y) => (
        <g key={y} transform={`translate(12 ${y})`}>
          <path d="M-39 0V14a39 16 0 0 0 78 0V0Z" fill="url(#blueWall)" stroke="#b1bcff" />
          <ellipse rx="39" ry="16" fill="url(#top)" stroke="#d3dfff" />
        </g>
      ))}
      <g transform="translate(-14 -35) rotate(-15) scale(.84 1)">
        <circle cx="10" r="46" fill="url(#blueWall)" />
        <circle r="46" fill="url(#front)" stroke="#eff4ff" strokeWidth="2" />
        <circle r="40" fill="url(#sapphire)" stroke="#c1caff" strokeWidth="2" />
        <path d="M-16 -20H17M-16 -9H17M-12 -20H-6C14 -20 12 5 -7 5H-13L8 24"
          fill="none" stroke="white" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

function Person() {
  return (
    <g>
      <path d="M-32 1V-7A34 30 0 0 1 32 -7V1Q0 17 -32 1Z" fill="url(#front)" stroke="#cbd7ff" />
      <path d="M10 -34Q32 -29 32 -7V1L19 6V-6Q19 -28 10 -34" fill="url(#right)" opacity=".72" />
      <circle cy="-58" r="21" fill="url(#sapphire)" stroke="#b5c2ff" />
    </g>
  );
}

function Clients() {
  return (
    <g>
      <g transform="translate(26 -13) scale(.83)"><Person /></g>
      <g transform="translate(-16 5)"><Person /></g>
    </g>
  );
}

const nodes = [
  { id: "sales", x: 109, y: 140, Icon: Sales },
  { id: "inventory", x: 651, y: 140, Icon: Stock },
  { id: "finance", x: 651, y: 460, Icon: Finance },
  { id: "crm", x: 109, y: 460, Icon: Clients },
];

function Circuit({ x, y, id }: { x: number; y: number; id: string }) {
  const path = "M0 0 82 46Q90 50 90 59V77Q90 86 99 91L270 186";
  return (
    <g className={`circuit route-${id}`} transform={`translate(${x} ${y}) scale(${x < 380 ? 1 : -1} ${y < 300 ? 1 : -1})`} fill="none">
      <path d={path} stroke="white" strokeWidth="7" opacity=".7" />
      <path className="cable" d={path} stroke="#919eff" strokeWidth="2.5" />
      <path d={path} stroke="#a8b6ff" transform="translate(0 -12)" strokeWidth="1.4" strokeDasharray="4 5" />
      <circle cx="90" cy="69" r="7" fill="#4e55ff" stroke="white" strokeWidth="3" />
      <path className="signal" d={path} pathLength="1" strokeLinecap="round" stroke="#4950ff" strokeWidth="4" />
    </g>
  );
}

export function Network() {
  return (
    <svg className="network" viewBox="0 0 760 610" aria-hidden="true">
      <Materials />
      <rect x="-160" y="-75" width="1080" height="820" fill="url(#lattice)" mask="url(#gridFade)" />
      <g stroke="#a4afff" strokeWidth="1.4" fill="none">
        <path d="M109 140 360 1Q380 -10 400 1L651 140M109 460 360 599Q380 610 400 599L651 460" strokeDasharray="6 7" />
        <path d="M109 140 8 196Q-8 205 8 214L145 290Q162 300 145 310L8 386Q-8 395 8 404L109 460M651 140 752 196Q768 205 752 214L615 290Q598 300 615 310L752 386Q768 395 752 404L651 460" opacity=".68" />
      </g>
      {nodes.map((node) => <Circuit key={node.id} {...node} />)}
      <Core />
      {nodes.map(({ id, x, y, Icon }) => (
        <g key={id} transform={`translate(${x} ${y})`}>
          <ellipse cy="39" rx="109" ry="54" fill="url(#cast)" />
          <g className={`pod pod-${id}`}>
            <use href="#podium" transform="scale(.48)" />
            <ellipse cy="4" rx="67" ry="28" fill="url(#cast)" />
            <g className="module-icon"><Icon /></g>
          </g>
        </g>
      ))}
    </svg>
  );
}
