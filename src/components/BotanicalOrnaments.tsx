interface CornerOrnamentsProps {
  tone?: "gold" | "burgundy";
}

function CornerStar({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height="48"
      viewBox="0 0 48 48"
      width="48"
    >
      <path d="M2 46V8h6M8 2h38" stroke="currentColor" strokeLinecap="square" strokeWidth="1.2" />
      <path d="M12 12v14M12 12h14" opacity="0.45" stroke="currentColor" strokeWidth="0.9" />
      {/* 4-point New Year star */}
      <path
        d="M12 4l1.8 5.2L19 11l-5.2 1.8L12 18l-1.8-5.2L5 11l5.2-1.8L12 4Z"
        fill="currentColor"
        opacity="0.88"
      />
      <circle cx="28" cy="12" fill="currentColor" opacity="0.55" r="1.4" />
      <circle cx="12" cy="28" fill="currentColor" opacity="0.55" r="1.4" />
    </svg>
  );
}

export function CornerOrnaments({ tone = "gold" }: CornerOrnamentsProps) {
  return (
    <div aria-hidden="true" className={`corner-ornaments corner-ornaments--${tone}`}>
      <CornerStar className="corner-ornament corner-ornament--tl" />
      <CornerStar className="corner-ornament corner-ornament--tr" />
      <CornerStar className="corner-ornament corner-ornament--bl" />
      <CornerStar className="corner-ornament corner-ornament--br" />
    </div>
  );
}

export function FloralDivider({ tone = "gold" }: { tone?: "gold" | "burgundy" }) {
  return (
    <div aria-hidden="true" className={`floral-divider floral-divider--${tone}`}>
      <span className="floral-divider__line" />
      <svg fill="none" height="22" viewBox="0 0 76 22" width="76">
        <path d="M4 11h18m32 0h18" opacity="0.55" stroke="currentColor" strokeWidth="1" />
        {/* Side mini sparkles */}
        <path d="M27 7l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z" fill="currentColor" opacity="0.6" />
        <path d="M49 7l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3Z" fill="currentColor" opacity="0.6" />
        {/* Center New Year starburst */}
        <path
          d="M38 1l2.2 7.2L47.5 11l-7.3 2.8L38 21l-2.2-7.2L28.5 11l7.3-2.8L38 1Z"
          fill="currentColor"
        />
      </svg>
      <span className="floral-divider__line" />
    </div>
  );
}
