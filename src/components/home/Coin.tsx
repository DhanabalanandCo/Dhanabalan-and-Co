import type { CSSProperties } from "react";
import type { IconName } from "@/components/Icon";
import { Icon } from "@/components/Icon";

type CoinProps = {
  /** Which icon sits on the coin face (search, badge, handshake, building). */
  icon: IconName;
  /** Active coin is rendered in the brand orange; inactive in white/grey. */
  active: boolean;
  /** Optional inline sizing override. */
  className?: string;
};

const ACCENT = "#c83e07";
const INK = "rgba(251,251,251,0.85)";
const RIDGE_INACTIVE = "rgba(251,251,251,0.45)";
const RIDGE_ACTIVE = "rgba(200,62,7,0.85)";

/**
 * The 3D "coin" icon recreated from the reference Strategy section.
 *
 * It is an SVG cylinder: an elliptical top face + a side band made of
 * vertical ridges (like the edge of a coin). The active coin is rendered
 * in the brand orange and inactive ones in white/transparent grey, with
 * a smooth colour transition when the active step changes.
 */
export function Coin({ icon, active, className }: CoinProps) {
  const stroke = active ? ACCENT : INK;
  const ridge = active ? RIDGE_ACTIVE : RIDGE_INACTIVE;
  const iconColor = active ? ACCENT : "#fbfbfb";

  const style: CSSProperties = {
    transition:
      "stroke 600ms cubic-bezier(0.22, 1, 0.36, 1), fill 600ms cubic-bezier(0.22, 1, 0.36, 1), color 600ms cubic-bezier(0.22, 1, 0.36, 1)",
  };

  return (
    <div className={`relative ${className ?? ""}`} style={style}>
      <svg
        viewBox="0 0 200 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* Side ridges — vertical lines giving the coin its edged look */}
        <g stroke={ridge} strokeWidth="1.2" strokeLinecap="round">
          {Array.from({ length: 26 }).map((_, i) => {
            const x = 22 + i * 6;
            return <line key={i} x1={x} y1="44" x2={x} y2="104" />;
          })}
        </g>

        {/* Cylinder body outline */}
        <path
          d="M22 44 C 22 30, 50 22, 100 22 C 150 22, 178 30, 178 44 L 178 104 C 178 118, 150 126, 100 126 C 50 126, 22 118, 22 104 Z"
          stroke={stroke}
          strokeWidth="2"
          fill="none"
        />

        {/* Top face ellipse */}
        <ellipse
          cx="100"
          cy="44"
          rx="78"
          ry="22"
          stroke={stroke}
          strokeWidth="2"
          fill="none"
        />

        {/* Bottom face (back half only, for depth) */}
        <path
          d="M22 104 C 22 118, 50 126, 100 126 C 150 126, 178 118, 178 104"
          stroke={stroke}
          strokeWidth="2"
          fill="none"
        />
      </svg>

      {/* Centered icon on the coin face */}
      <div
        className="pointer-events-none absolute left-1/2 top-[22%] -translate-x-1/2"
        style={{ width: "34%", aspectRatio: "1 / 1", color: iconColor, transition: "color 600ms cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <Icon name={icon} className="h-full w-full" strokeWidth={1.6} />
      </div>
    </div>
  );
}
