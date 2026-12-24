// Original SVG illustrations used as FPO artwork. Swap for real/AI photography later by
// replacing these components with <img src="/images/…" alt="…" width height loading="lazy" />.
import Icon from './Icon.jsx';

export function HeroArt() {
  return (
    <div className="heroart" role="img" aria-label="Illustration of a website dashboard, analytics chart and mobile app">
      <div className="heroart__glow" />
      <svg viewBox="0 0 560 460" className="heroart__svg" aria-hidden="true">
        <defs>
          <linearGradient id="ha-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6c63ff" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
          <linearGradient id="ha-b" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#22d3ee" stopOpacity=".55" />
            <stop offset="1" stopColor="#22d3ee" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* browser window */}
        <g>
          <rect x="30" y="40" width="400" height="290" rx="20" fill="#121a3a" stroke="#2b3563" />
          <path d="M30 60a20 20 0 0 1 20-20h360a20 20 0 0 1 20 20v22H30V60Z" fill="#1a2350" />
          <circle cx="54" cy="61" r="5" fill="#ff6b6b" />
          <circle cx="72" cy="61" r="5" fill="#ffb545" />
          <circle cx="90" cy="61" r="5" fill="#3ddc97" />
          <rect x="120" y="53" width="220" height="16" rx="8" fill="#0d1330" />
          <text x="132" y="65" fontSize="10" fill="#7d89c6" fontFamily="Inter, sans-serif">atbsoftware.in</text>

          {/* code lines */}
          <g fontFamily="ui-monospace, Menlo, Consolas, monospace" fontSize="12">
            <text x="54" y="112" fill="#7d89c6">const</text>
            <text x="98" y="112" fill="#22d3ee">growth</text>
            <text x="150" y="112" fill="#e8ecff">= await</text>
            <text x="212" y="112" fill="#ffb545">atb</text>
            <text x="244" y="112" fill="#e8ecff">.build(idea);</text>
            <text x="54" y="136" fill="#7d89c6">deploy</text>
            <text x="100" y="136" fill="#e8ecff">(growth,</text>
            <text x="150" y="136" fill="#3ddc97">'fast'</text>
            <text x="190" y="136" fill="#e8ecff">);</text>
          </g>

          {/* chart */}
          <rect x="54" y="160" width="230" height="146" rx="14" fill="#0d1330" stroke="#2b3563" />
          <path d="M70 280c30-6 36-52 66-48s34 30 62 6 36-58 70-64v100H70Z" fill="url(#ha-b)" />
          <path d="M70 280c30-6 36-52 66-48s34 30 62 6 36-58 70-64" fill="none" stroke="url(#ha-a)" strokeWidth="3.5" strokeLinecap="round" />
          <g stroke="#2b3563">
            <path d="M70 200h198M70 232h198M70 264h198" strokeDasharray="3 5" />
          </g>

          {/* side stats */}
          <rect x="298" y="160" width="96" height="68" rx="14" fill="#0d1330" stroke="#2b3563" />
          <text x="312" y="184" fontSize="10" fill="#7d89c6" fontFamily="Inter, sans-serif">Visitors</text>
          <text x="312" y="212" fontSize="22" fontWeight="700" fill="#fff" fontFamily="Sora, sans-serif">12.4k</text>
          <rect x="298" y="238" width="96" height="68" rx="14" fill="#0d1330" stroke="#2b3563" />
          <text x="312" y="262" fontSize="10" fill="#7d89c6" fontFamily="Inter, sans-serif">Inquiries</text>
          <text x="312" y="290" fontSize="22" fontWeight="700" fill="#3ddc97" fontFamily="Sora, sans-serif">+38%</text>
        </g>

        {/* phone */}
        <g className="heroart__phone">
          <rect x="400" y="150" width="130" height="260" rx="24" fill="#0d1330" stroke="#3a4680" strokeWidth="2" />
          <rect x="450" y="160" width="30" height="6" rx="3" fill="#2b3563" />
          <rect x="414" y="182" width="102" height="54" rx="12" fill="url(#ha-a)" />
          <rect x="424" y="194" width="52" height="7" rx="3.5" fill="#fff" opacity=".9" />
          <rect x="424" y="208" width="34" height="6" rx="3" fill="#fff" opacity=".55" />
          <rect x="414" y="248" width="46" height="46" rx="12" fill="#1a2350" />
          <rect x="470" y="248" width="46" height="46" rx="12" fill="#1a2350" />
          <rect x="414" y="304" width="102" height="14" rx="7" fill="#1a2350" />
          <rect x="414" y="326" width="70" height="14" rx="7" fill="#1a2350" />
          <rect x="414" y="360" width="102" height="34" rx="17" fill="#ffb545" />
          <rect x="442" y="373" width="46" height="8" rx="4" fill="#0a0f24" opacity=".75" />
        </g>
      </svg>

      <div className="chip chip--a"><Icon name="bolt" size={16} /> 98 Lighthouse score</div>
      <div className="chip chip--b"><Icon name="shield" size={16} /> SSL secured</div>
      <div className="chip chip--c"><Icon name="chart" size={16} /> Page 1 on Google</div>
    </div>
  );
}

export function AboutArt() {
  return (
    <svg viewBox="0 0 520 440" className="aboutart" role="img" aria-label="Illustration of a team collaborating around a workspace">
      <defs>
        <linearGradient id="ab-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1a2350" />
          <stop offset="1" stopColor="#0d1330" />
        </linearGradient>
        <linearGradient id="ab-a" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6c63ff" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <rect width="520" height="440" rx="28" fill="url(#ab-bg)" />
      <circle cx="420" cy="90" r="46" fill="#ffb545" opacity=".9" />
      <circle cx="420" cy="90" r="70" fill="none" stroke="#ffb545" opacity=".25" />
      {/* desk */}
      <rect x="40" y="330" width="440" height="14" rx="7" fill="#2b3563" />
      {/* monitor */}
      <rect x="150" y="170" width="230" height="140" rx="12" fill="#0a0f24" stroke="#3a4680" strokeWidth="2" />
      <rect x="164" y="184" width="202" height="112" rx="6" fill="url(#ab-a)" opacity=".9" />
      <path d="M180 270c24-10 34-40 58-34s30 22 52 0 34-36 60-30" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".9" />
      <rect x="180" y="200" width="70" height="8" rx="4" fill="#fff" opacity=".85" />
      <rect x="180" y="216" width="46" height="8" rx="4" fill="#fff" opacity=".5" />
      <path d="M255 310v20M215 330h80" stroke="#3a4680" strokeWidth="6" strokeLinecap="round" />
      {/* person left */}
      <circle cx="90" cy="230" r="26" fill="#f2c9a5" />
      <path d="M64 226c2-22 24-30 40-18-2-12-30-22-46 0-6 8-4 16 6 18Z" fill="#251a3f" />
      <path d="M52 330c0-40 16-70 38-70s38 30 38 70H52Z" fill="#6c63ff" />
      {/* person right */}
      <circle cx="440" cy="240" r="26" fill="#b98262" />
      <path d="M414 236c0-24 52-26 52 0-10-10-40-10-52 0Z" fill="#12091f" />
      <path d="M402 330c0-40 16-68 38-68s38 28 38 68H402Z" fill="#22d3ee" />
      {/* plant */}
      <path d="M40 330c-4-24 0-44 14-58 4 20 2 40-2 58h-12Z" fill="#3ddc97" />
      <path d="M62 330c0-20 6-36 18-48 0 18-4 34-8 48h-10Z" fill="#2cb67d" />
      {/* floating cards */}
      <g className="aboutart__float">
        <rect x="60" y="80" width="110" height="46" rx="12" fill="#fff" opacity=".96" />
        <circle cx="82" cy="103" r="11" fill="#3ddc97" />
        <path d="m77 103 4 4 8-8" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="100" y="94" width="56" height="7" rx="3.5" fill="#1b2140" />
        <rect x="100" y="108" width="36" height="6" rx="3" fill="#9aa3c7" />
      </g>
    </svg>
  );
}

export function ProductArt({ hue = 240, icon, status = 'Work in progress', image }) {
  const isLive = status.toLowerCase().includes('live');
  return (
    <div className="productart" style={{ '--h': hue }} aria-hidden="true">
      {image ? (
        <>
          <img src={image} alt="" className="productart__img" loading="lazy" decoding="async" />
          <div className="productart__scrim" />
        </>
      ) : (
        <svg viewBox="0 0 240 140" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id={`dots-${hue}`} width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.3" fill="#fff" opacity=".28" />
            </pattern>
          </defs>
          <rect width="240" height="140" fill={`url(#dots-${hue})`} />
          <rect x="26" y="26" width="128" height="88" rx="10" fill="#fff" opacity=".16" />
          <rect x="38" y="40" width="70" height="8" rx="4" fill="#fff" opacity=".7" />
          <rect x="38" y="56" width="44" height="6" rx="3" fill="#fff" opacity=".4" />
          <path d="M38 100c14-4 18-22 32-20s16 12 30 0 20-16 40-14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85" />
          <rect x="150" y="60" width="66" height="56" rx="10" fill="#fff" opacity=".24" />
        </svg>
      )}
      <span className={`wip ${isLive ? 'wip--live' : ''}`}>
        <span className="wip__dot" /> {status}
      </span>
      <span className="productart__icon"><Icon name={icon} size={30} /></span>
    </div>
  );
}
