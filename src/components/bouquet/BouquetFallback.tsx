import { useEffect } from "react";

const blooms = [
  { id: "gerbera", x: 118, y: 76, color: "#d99aa9", inner: "#ebb8c4", center: "#7a3d4d", petals: 14, size: 16 },
  { id: "tulip", x: 198, y: 46, color: "#f4dce3", inner: "#fff2ee", center: "#d8b77a", petals: 6, size: 17 },
  { id: "sunflower", x: 270, y: 86, color: "#e5aa45", inner: "#f3ca6b", center: "#55352c", petals: 16, size: 15 },
  { id: "rose", x: 207, y: 122, color: "#8f3150", inner: "#a84a62", center: "#d8b77a", petals: 10, size: 16 },
];

export function BouquetFallback({
  onFallback,
  selectedFlower = null,
}: {
  onFallback?: () => void;
  selectedFlower?: string | null;
}) {
  useEffect(() => onFallback?.(), [onFallback]);

  return (
    <div className="bouquet-fallback">
      <svg
        aria-labelledby="bouquet-fallback-title bouquet-fallback-description"
        className="bouquet-fallback__art"
        role="img"
        viewBox="0 0 390 330"
      >
        <title id="bouquet-fallback-title">A bouquet made especially for Lilian</title>
        <desc id="bouquet-fallback-description">
          A still bouquet of a rose, gerbera, tulip, and sunflower wrapped in blush and cream paper.
        </desc>
        <defs>
          <linearGradient id="wrap" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#fff8f0" />
            <stop offset="0.55" stopColor="#efd4d9" />
            <stop offset="1" stopColor="#d99aa9" />
          </linearGradient>
          <radialGradient id="bouquet-aura" cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#d8b77a" stopOpacity="0.24" />
            <stop offset="65%" stopColor="#d99aa9" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#241522" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="196" cy="128" fill="url(#bouquet-aura)" r="126" />
        {/* Korean-style gold-trimmed pleated fan wrapping sheets */}
        <g stroke="#d8b77a" strokeWidth="3">
          <rect fill="#fae9e2" height="150" rx="2" transform="rotate(-48 130 165)" width="58" x="102" y="24" />
          <rect fill="#fff6f0" height="156" rx="2" transform="rotate(-28 158 165)" width="60" x="128" y="12" />
          <rect fill="#fff8f2" height="162" rx="2" width="64" x="163" y="4" />
          <rect fill="#fff6f0" height="156" rx="2" transform="rotate(28 232 165)" width="60" x="202" y="12" />
          <rect fill="#fae9e2" height="150" rx="2" transform="rotate(48 260 165)" width="58" x="230" y="24" />
        </g>
        <g fill="none" stroke="#64785b" strokeLinecap="round" strokeWidth="5">
          <path d="M118 84 186 248" />
          <path d="M198 58 196 252" />
          <path d="M270 92 206 249" />
          <path d="M207 129 199 255" />
        </g>
        <g fill="#64785b">
          <ellipse cx="145" cy="169" rx="9" ry="30" transform="rotate(-43 145 169)" />
          <ellipse cx="236" cy="169" rx="9" ry="30" transform="rotate(42 236 169)" />
          <ellipse cx="173" cy="208" rx="8" ry="24" transform="rotate(-56 173 208)" />
          <ellipse cx="224" cy="207" rx="8" ry="24" transform="rotate(55 224 207)" />
          <ellipse cx="122" cy="148" rx="10" ry="26" transform="rotate(-62 122 148)" />
          <ellipse cx="268" cy="148" rx="10" ry="26" transform="rotate(62 268 148)" />
        </g>
        {/* Filler lavender sprigs */}
        <g fill="#c9b9d9" opacity="0.9">
          <ellipse cx="152" cy="46" rx="4" ry="7" />
          <ellipse cx="156" cy="58" rx="4.5" ry="7" />
          <ellipse cx="160" cy="70" rx="4.5" ry="7" />
          <ellipse cx="238" cy="44" rx="4" ry="7" />
          <ellipse cx="234" cy="56" rx="4.5" ry="7" />
          <ellipse cx="230" cy="68" rx="4.5" ry="7" />
        </g>
        {/* Baby's breath filler dots */}
        <g fill="#fff8f0" opacity="0.92">
          <circle cx="152" cy="108" r="5" />
          <circle cx="162" cy="102" r="4" />
          <circle cx="144" cy="116" r="4" />
          <circle cx="242" cy="112" r="5" />
          <circle cx="232" cy="106" r="4" />
          <circle cx="252" cy="120" r="4" />
          <circle cx="164" cy="158" r="4.5" />
          <circle cx="174" cy="166" r="3.5" />
          <circle cx="234" cy="156" r="4.5" />
          <circle cx="226" cy="165" r="3.5" />
          <circle cx="195" cy="96" r="4" />
          <circle cx="182" cy="86" r="3.5" />
          <circle cx="215" cy="84" r="3.5" />
        </g>
        {/* Small chamomile filler blossoms */}
        <g>
          {[
            { x: 158, y: 138, c: "#fff8f0" },
            { x: 242, y: 140, c: "#f4dce3" },
            { x: 170, y: 78, c: "#c9b9d9" },
            { x: 230, y: 78, c: "#fff8f0" },
          ].map((b) => (
            <g key={`filler-${b.x}-${b.y}`} transform={`translate(${b.x} ${b.y})`}>
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <ellipse
                  cx={Math.cos((deg * Math.PI) / 180) * 6}
                  cy={Math.sin((deg * Math.PI) / 180) * 6}
                  fill={b.c}
                  key={deg}
                  rx="4"
                  ry="6"
                  transform={`rotate(${deg})`}
                />
              ))}
              <circle fill="#d8b77a" r="4" />
            </g>
          ))}
        </g>
        <path d="m120 186 76 41 76-41-10 38-66 15-66-15z" fill="#f4dce3" opacity="0.88" />
        <path d="m128 191 68 36 66-37-22 98h-91z" fill="url(#wrap)" stroke="#d8b77a" strokeWidth="2" />
        <path d="m194 245 13 13-13 13-13-13z" fill="#681f3d" stroke="#d8b77a" strokeWidth="2" />
        <path d="M194 257c-27-24-48 12-1 35 45-25 26-57 1-35Z" fill="#8f3150" />
        <g>
          {blooms.map((bloom) => {
            const isSelected = selectedFlower === bloom.id;
            return (
              <g key={bloom.id} transform={`translate(${bloom.x} ${bloom.y})`}>
                {isSelected && (
                  <circle fill="none" opacity="0.85" r={bloom.size * 2} stroke="#d8b77a" strokeDasharray="4 4" strokeWidth="1.5" />
                )}
                {bloom.id === "tulip" ? (
                  <g>
                    <ellipse cx="-11" cy="2" fill={bloom.color} rx="11" ry="21" transform="rotate(-18 -11 2)" />
                    <ellipse cx="11" cy="2" fill={bloom.color} rx="11" ry="21" transform="rotate(18 11 2)" />
                    <ellipse cx="0" cy="0" fill={bloom.inner} rx="12" ry="22" stroke="#d8b77a" strokeOpacity="0.25" strokeWidth="0.8" />
                  </g>
                ) : (
                  <>
                    {Array.from({ length: bloom.petals }, (_, index) => {
                      const angle = (index / bloom.petals) * Math.PI * 2;
                      return (
                        <ellipse
                          cx={Math.cos(angle) * bloom.size * 0.72}
                          cy={Math.sin(angle) * bloom.size * 0.72}
                          fill={bloom.color}
                          key={`outer-${index}`}
                          rx={bloom.size * 0.38}
                          ry={bloom.size * 0.8}
                          stroke="#fff8f0"
                          strokeOpacity="0.28"
                          strokeWidth="0.7"
                          transform={`rotate(${(angle * 180) / Math.PI})`}
                        />
                      );
                    })}
                    {Array.from({ length: Math.max(6, Math.floor(bloom.petals * 0.6)) }, (_, index) => {
                      const angle = (index / Math.max(6, Math.floor(bloom.petals * 0.6))) * Math.PI * 2 + 0.35;
                      return (
                        <ellipse
                          cx={Math.cos(angle) * bloom.size * 0.42}
                          cy={Math.sin(angle) * bloom.size * 0.42}
                          fill={bloom.inner}
                          key={`inner-${index}`}
                          rx={bloom.size * 0.28}
                          ry={bloom.size * 0.56}
                          transform={`rotate(${(angle * 180) / Math.PI})`}
                        />
                      );
                    })}
                    <circle fill={bloom.center} r={bloom.size * 0.44} />
                  </>
                )}
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
