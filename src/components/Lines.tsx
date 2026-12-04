import type { ReactNode } from "react";

/** Renders each line inside a mask so it slides up when its parent gets `is-visible`. */
export default function Lines({
  lines,
  delay = 0,
  step = 0.09,
}: {
  lines: ReactNode[];
  delay?: number;
  step?: number;
}) {
  return (
    <>
      {lines.map((l, i) => (
        <span className="line" key={i}>
          <span style={{ "--d": `${delay + i * step}s` } as React.CSSProperties}>{l}</span>
        </span>
      ))}
    </>
  );
}
