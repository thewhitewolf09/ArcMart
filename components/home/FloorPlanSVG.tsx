export default function FloorPlanSVG({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 440 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="AI-generated 2D floor plan"
    >
      {/* Background */}
      <rect width="440" height="340" fill="#f4f5f7" rx="4" />

      {/* Grid lines */}
      {[40, 80, 120, 160, 200, 240, 280, 320, 360, 400].map((x) => (
        <line key={`vg-${x}`} x1={x} y1="0" x2={x} y2="340" stroke="#c3c9d5" strokeWidth="0.5" strokeDasharray="2 4" />
      ))}
      {[40, 80, 120, 160, 200, 240, 280, 320].map((y) => (
        <line key={`hg-${y}`} x1="0" y1={y} x2="440" y2={y} stroke="#c3c9d5" strokeWidth="0.5" strokeDasharray="2 4" />
      ))}

      {/* ── OUTER WALLS ── */}
      <rect x="30" y="24" width="380" height="292" fill="none" stroke="#122750" strokeWidth="5" />

      {/* ── ROOM FILLS ── */}
      {/* Living Room – left-bottom */}
      <rect x="32" y="160" width="196" height="154" fill="#dce3ef" />
      {/* Master Bedroom – top-left */}
      <rect x="32" y="26" width="178" height="132" fill="#e8edf5" />
      {/* Bedroom 2 – top-right */}
      <rect x="212" y="26" width="196" height="106" fill="#e8edf5" />
      {/* Kitchen – right-mid */}
      <rect x="232" y="132" width="176" height="96" fill="#eff2f8" />
      {/* Bathroom – right-bottom */}
      <rect x="332" y="228" width="76" height="86" fill="#f0f3f8" />
      {/* Entry / Foyer */}
      <rect x="232" y="228" width="98" height="86" fill="#e4eaf3" />

      {/* ── INNER WALLS (stroke only) ── */}
      {/* Divider: master bedroom | living */}
      <line x1="32" y1="158" x2="210" y2="158" stroke="#122750" strokeWidth="3.5" />
      {/* Divider: master | bedroom 2 */}
      <line x1="210" y1="26" x2="210" y2="132" stroke="#122750" strokeWidth="3.5" />
      {/* Divider: bedroom 2 | kitchen */}
      <line x1="210" y1="132" x2="408" y2="132" stroke="#122750" strokeWidth="3.5" />
      {/* Divider: living | entry + bath */}
      <line x1="228" y1="158" x2="228" y2="314" stroke="#122750" strokeWidth="3.5" />
      {/* Divider: kitchen top */}
      <line x1="230" y1="132" x2="230" y2="228" stroke="#122750" strokeWidth="3.5" />
      {/* Divider: entry | bathroom */}
      <line x1="330" y1="228" x2="330" y2="316" stroke="#122750" strokeWidth="3.5" />
      {/* Divider: kitchen | bathroom (horiz) */}
      <line x1="230" y1="228" x2="408" y2="228" stroke="#122750" strokeWidth="3.5" />

      {/* ── DOORS ── */}
      {/* Master bedroom door */}
      <path d="M122 158 Q122 140 140 140" stroke="#122750" strokeWidth="1.5" fill="none" />
      <line x1="122" y1="158" x2="122" y2="140" stroke="#122750" strokeWidth="1.5" />
      {/* Living room door */}
      <path d="M32 226 Q50 226 50 208" stroke="#122750" strokeWidth="1.5" fill="none" />
      <line x1="32" y1="226" x2="50" y2="226" stroke="#122750" strokeWidth="1.5" />
      {/* Bedroom 2 door */}
      <path d="M300 132 Q300 114 318 114" stroke="#122750" strokeWidth="1.5" fill="none" />
      <line x1="300" y1="132" x2="300" y2="114" stroke="#122750" strokeWidth="1.5" />
      {/* Bathroom door */}
      <path d="M330 272 Q348 272 348 254" stroke="#122750" strokeWidth="1.5" fill="none" />
      <line x1="330" y1="272" x2="348" y2="272" stroke="#122750" strokeWidth="1.5" />

      {/* ── WINDOWS ── */}
      {/* Master bedroom – top */}
      <rect x="70" y="21" width="48" height="7" fill="#fff" stroke="#122750" strokeWidth="1.5" />
      <line x1="94" y1="21" x2="94" y2="28" stroke="#122750" strokeWidth="1" />
      {/* Bedroom 2 – top */}
      <rect x="272" y="21" width="48" height="7" fill="#fff" stroke="#122750" strokeWidth="1.5" />
      <line x1="296" y1="21" x2="296" y2="28" stroke="#122750" strokeWidth="1" />
      {/* Living – left */}
      <rect x="23" y="210" width="7" height="44" fill="#fff" stroke="#122750" strokeWidth="1.5" />
      <line x1="23" y1="232" x2="30" y2="232" stroke="#122750" strokeWidth="1" />
      {/* Kitchen – right */}
      <rect x="405" y="148" width="7" height="36" fill="#fff" stroke="#122750" strokeWidth="1.5" />
      <line x1="405" y1="166" x2="412" y2="166" stroke="#122750" strokeWidth="1" />

      {/* ── ROOM LABELS ── */}
      <text x="121" y="100" textAnchor="middle" fill="#122750" fontSize="11" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">Master</text>
      <text x="121" y="115" textAnchor="middle" fill="#122750" fontSize="11" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">Bedroom</text>
      <text x="121" y="130" textAnchor="middle" fill="#5e6b87" fontSize="9" fontFamily="Inter, system-ui, sans-serif">14&#39; × 12&#39;</text>

      <text x="308" y="78" textAnchor="middle" fill="#122750" fontSize="11" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">Bedroom 2</text>
      <text x="308" y="93" textAnchor="middle" fill="#5e6b87" fontSize="9" fontFamily="Inter, system-ui, sans-serif">12&#39; × 10&#39;</text>

      <text x="128" y="240" textAnchor="middle" fill="#122750" fontSize="11" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">Living Room</text>
      <text x="128" y="255" textAnchor="middle" fill="#5e6b87" fontSize="9" fontFamily="Inter, system-ui, sans-serif">18&#39; × 14&#39;</text>

      <text x="319" y="178" textAnchor="middle" fill="#122750" fontSize="10" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">Kitchen</text>
      <text x="319" y="193" textAnchor="middle" fill="#5e6b87" fontSize="9" fontFamily="Inter, system-ui, sans-serif">14&#39; × 9&#39;</text>

      <text x="369" y="268" textAnchor="middle" fill="#122750" fontSize="9" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">Bath</text>

      <text x="279" y="262" textAnchor="middle" fill="#122750" fontSize="10" fontWeight="600" fontFamily="Inter, system-ui, sans-serif">Foyer</text>

      {/* ── DIMENSION LINES ── */}
      {/* Horizontal top */}
      <line x1="30" y1="14" x2="408" y2="14" stroke="#5e6b87" strokeWidth="1" />
      <line x1="30" y1="10" x2="30" y2="18" stroke="#5e6b87" strokeWidth="1" />
      <line x1="408" y1="10" x2="408" y2="18" stroke="#5e6b87" strokeWidth="1" />
      <text x="219" y="11" textAnchor="middle" fill="#5e6b87" fontSize="8" fontFamily="Inter, system-ui, sans-serif">38&#39;-0&#34;</text>
      {/* Vertical left */}
      <line x1="18" y1="26" x2="18" y2="314" stroke="#5e6b87" strokeWidth="1" />
      <line x1="14" y1="26" x2="22" y2="26" stroke="#5e6b87" strokeWidth="1" />
      <line x1="14" y1="314" x2="22" y2="314" stroke="#5e6b87" strokeWidth="1" />
      <text x="11" y="175" textAnchor="middle" fill="#5e6b87" fontSize="8" fontFamily="Inter, system-ui, sans-serif" transform="rotate(-90, 11, 175)">28&#39;-0&#34;</text>

      {/* ── NORTH ARROW ── */}
      <circle cx="408" cy="310" r="12" fill="#122750" />
      <text x="408" y="315" textAnchor="middle" fill="#f4f5f7" fontSize="10" fontWeight="700" fontFamily="Inter, system-ui, sans-serif">N</text>

      {/* ── TITLE BLOCK ── */}
      <rect x="30" y="324" width="200" height="12" rx="2" fill="none" />
      <text x="33" y="334" fill="#5e6b87" fontSize="8" fontFamily="Inter, system-ui, sans-serif" fontWeight="500">ArcMart AI Floor Plan · 3BHK · Plot: 1,200 sqft · v1</text>
    </svg>
  )
}
