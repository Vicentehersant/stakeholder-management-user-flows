import type { ReactNode } from "react";

const HEIGHTS = [100, 74, 58, 42, 42, 42, 42, 42, 42, 58, 74, 100];

/** A dark surface with stepped pixel columns along the bottom edge. */
export function PixelFrame({ children }: { children: ReactNode }) {
  return (
    <div className="fk fk-frame">
      <div className="fk-pixels" aria-hidden="true">
        {HEIGHTS.map((height, index) => (
          <span key={index} style={{ height: `${height}%`, opacity: 0.5 + height / 200 }} />
        ))}
      </div>
      {children}
    </div>
  );
}
