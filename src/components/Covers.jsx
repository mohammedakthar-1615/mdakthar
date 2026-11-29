/* Illustrated project covers. Add your own, or replace with <img src="..." alt="..." /> */

function Harvest() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" className="ft" />
      <circle className="s a fa" cx="290" cy="90" r="46" />
      <path className="s b ff" d="M40 300V170a90 90 0 0 1 180 0v130z" />
      <g className="s c ff">
        <rect x="240" y="190" width="130" height="8" />
        <rect x="240" y="214" width="130" height="8" opacity="0.7" />
        <rect x="240" y="238" width="130" height="8" opacity="0.4" />
      </g>
      <circle className="s d fs" cx="130" cy="190" r="22" />
    </svg>
  );
}

function Spend() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" className="ft" />
      <rect className="s a ff" x="140" y="40" width="120" height="220" rx="22" />
      <rect className="s c fb" x="152" y="56" width="96" height="188" rx="12" />
      <circle className="s b fa" cx="88" cy="214" r="40" />
      <circle className="s d fa" cx="326" cy="96" r="26" />
      <circle className="s b ff" cx="300" cy="222" r="16" />
      <rect className="s c fa" x="166" y="84" width="68" height="10" rx="5" />
      <rect className="s c ft" x="166" y="108" width="48" height="10" rx="5" />
    </svg>
  );
}

function Trail() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" className="ft" />
      <circle className="s b fa" cx="300" cy="80" r="34" />
      <polygon className="s a ff" points="20,300 140,100 260,300" />
      <polygon className="s c fs" points="150,300 260,150 380,300" />
      <polygon className="s d fa" points="104,150 140,100 176,150 140,138" />
      <path
        className="s c"
        d="M40 270C120 240 160 280 240 250S330 230 370 250"
        fill="none"
        stroke="var(--fg)"
        strokeWidth="3"
        strokeDasharray="8 8"
      />
    </svg>
  );
}

function Kiln() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" className="ft" />
      <rect className="s c ff" x="0" y="248" width="400" height="52" />
      <ellipse className="s b fa" cx="200" cy="130" rx="62" ry="84" />
      <rect className="s a fa" x="176" y="30" width="48" height="40" rx="8" />
      <ellipse className="s d fs" cx="176" cy="118" rx="14" ry="32" />
      <circle className="s b ff" cx="318" cy="130" r="30" />
      <circle className="s a ff" cx="82" cy="170" r="20" />
    </svg>
  );
}

function Gigabase() {
  return (
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">
      <rect width="400" height="300" className="ft" />
      <g stroke="var(--fg)" strokeWidth="1.5" opacity="0.3">
        <path d="M0 60h400M0 120h400M0 180h400M0 240h400" />
        <path d="M60 0v300M140 0v300M220 0v300M300 0v300" />
      </g>
      <g className="s a ff">
        <rect x="66" y="158" width="66" height="122" />
        <rect x="146" y="96" width="82" height="184" />
        <rect x="242" y="174" width="92" height="106" />
      </g>
      <g className="s c fb">
        <rect x="80" y="174" width="12" height="12" />
        <rect x="102" y="174" width="12" height="12" />
        <rect x="80" y="196" width="12" height="12" />
        <rect x="160" y="114" width="14" height="14" />
        <rect x="184" y="114" width="14" height="14" />
        <rect x="160" y="140" width="14" height="14" />
        <rect x="184" y="140" width="14" height="14" />
        <rect x="258" y="192" width="16" height="16" />
        <rect x="286" y="192" width="16" height="16" />
      </g>
      <circle className="s b fa" cx="312" cy="84" r="34" />
      <circle className="s d fs" cx="312" cy="84" r="13" />
      <path className="s c" d="M50 150h70v36" fill="none" stroke="var(--fg)" strokeWidth="4" />
      <rect className="s d fa" x="30" y="136" width="22" height="22" rx="5" />
    </svg>
  );
}

export const covers = { harvest: Harvest, spend: Spend, trail: Trail, kiln: Kiln, gigabase: Gigabase };
