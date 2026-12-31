const SPARKS = [
  { left: "7%", delay: "0s", duration: "13s", size: "5px", color: "#f4dfb4", drift: "18px" },
  { left: "15%", delay: "-4s", duration: "16s", size: "4px", color: "#d8b77a", drift: "-14px" },
  { left: "26%", delay: "-9s", duration: "12s", size: "6px", color: "#fff8f0", drift: "22px" },
  { left: "37%", delay: "-2s", duration: "15s", size: "4px", color: "#d99aa9", drift: "-18px" },
  { left: "48%", delay: "-7s", duration: "14s", size: "5px", color: "#f4dfb4", drift: "16px" },
  { left: "59%", delay: "-11s", duration: "17s", size: "7px", color: "#d8b77a", drift: "-20px" },
  { left: "69%", delay: "-5s", duration: "13s", size: "4px", color: "#fff8f0", drift: "14px" },
  { left: "79%", delay: "-10s", duration: "15s", size: "6px", color: "#f4dfb4", drift: "-16px" },
  { left: "88%", delay: "-1s", duration: "14s", size: "5px", color: "#d99aa9", drift: "-22px" },
  { left: "94%", delay: "-8s", duration: "18s", size: "4px", color: "#d8b77a", drift: "-12px" },
  { left: "31%", delay: "-6s", duration: "19s", size: "5px", color: "#c9b9d9", drift: "20px" },
  { left: "74%", delay: "-13s", duration: "16s", size: "4px", color: "#f4dfb4", drift: "-14px" },
];

const STARS = [
  { top: "8%", left: "11%", size: "10px", delay: "0s", duration: "3.2s" },
  { top: "14%", left: "82%", size: "12px", delay: "1.1s", duration: "3.8s" },
  { top: "24%", left: "31%", size: "8px", delay: "0.7s", duration: "3.5s" },
  { top: "32%", left: "73%", size: "10px", delay: "2.1s", duration: "4.2s" },
  { top: "45%", left: "7%", size: "11px", delay: "1.6s", duration: "3.4s" },
  { top: "52%", left: "91%", size: "9px", delay: "0.4s", duration: "4.0s" },
  { top: "63%", left: "22%", size: "8px", delay: "2.4s", duration: "3.6s" },
  { top: "71%", left: "66%", size: "12px", delay: "1.0s", duration: "4.4s" },
  { top: "82%", left: "14%", size: "10px", delay: "0.9s", duration: "3.3s" },
  { top: "88%", left: "84%", size: "11px", delay: "1.9s", duration: "4.1s" },
];

const FIREWORKS = [
  { top: "16%", left: "18%", size: "150px", delay: "0s", duration: "6.5s", color: "#d8b77a" },
  { top: "22%", left: "78%", size: "170px", delay: "2.2s", duration: "7.2s", color: "#f4dfb4" },
  { top: "58%", left: "14%", size: "130px", delay: "4.1s", duration: "6.8s", color: "#d99aa9" },
  { top: "66%", left: "84%", size: "155px", delay: "1.4s", duration: "7.6s", color: "#d8b77a" },
];

export function AmbientBackdrop() {
  return (
    <div aria-hidden="true" className="ambient-backdrop">
      <div className="ambient-leak ambient-leak--one" />
      <div className="ambient-leak ambient-leak--two" />
      <div className="ambient-leak ambient-leak--three" />

      {/* Subtle New Year firework starbursts blooming across the night sky */}
      <div className="ambient-fireworks">
        {FIREWORKS.map((fw, index) => (
          <span
            className="ambient-firework"
            key={index}
            style={
              {
                top: fw.top,
                left: fw.left,
                width: fw.size,
                height: fw.size,
                animationDelay: fw.delay,
                animationDuration: fw.duration,
                "--fw-color": fw.color,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Twinkling 4-point New Year stars */}
      <div className="ambient-stars">
        {STARS.map((star, index) => (
          <span
            className="ambient-star ambient-star--spark"
            key={index}
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      {/* Rising golden champagne sparks & bokeh */}
      <div className="ambient-sparks">
        {SPARKS.map((spark, index) => (
          <span
            className="ambient-spark"
            key={index}
            style={
              {
                left: spark.left,
                width: spark.size,
                height: spark.size,
                backgroundColor: spark.color,
                animationDelay: spark.delay,
                animationDuration: spark.duration,
                "--spark-drift": spark.drift,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
