import type { SVGProps } from "react";

export type IconName =
  | "lock"
  | "target"
  | "key"
  | "chart"
  | "scales"
  | "badge"
  | "handshake"
  | "building"
  | "search"
  | "arrow-left"
  | "arrow-right";

type IconProps = SVGProps<SVGSVGElement> & { name: IconName };

/**
 * Thin line-style icons matching the reference site's stroke treatment
 * (1.5px strokes, rounded caps/joins). Colour is controlled by `stroke`
 * (defaults to currentColor) so the same icon works on light and dark.
 */
const paths: Record<IconName, React.ReactNode> = {
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <circle cx="12" cy="15.5" r="1.2" />
    </>
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
    </>
  ),
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l9-9" />
      <path d="M16 7l3 3" />
      <path d="M18.5 4.5l1.5 1.5" />
    </>
  ),
  chart: (
    <>
      <path d="M3 20h18" />
      <path d="M5 20V10" />
      <path d="M10 20V4" />
      <path d="M15 20v-7" />
      <path d="M20 20V8" />
      <path d="M5 10l5-6 5 5 5-3" />
    </>
  ),
  scales: (
    <>
      <path d="M12 4v16" />
      <path d="M5 8h14" />
      <path d="M5 8l-3 7a3 3 0 0 0 6 0L5 8Z" />
      <path d="M19 8l-3 7a3 3 0 0 0 6 0l-3-7Z" />
      <path d="M8 20h8" />
    </>
  ),
  badge: (
    <>
      <path d="M12 3l2.4 1.8 3-.3 1 2.8 2.6 1.5-1 2.9 1 2.9-2.6 1.5-1 2.8-3-.3L12 21l-2.4-1.8-3 .3-1-2.8L3 15.2l1-2.9-1-2.9 2.6-1.5 1-2.8 3 .3L12 3Z" />
      <path d="M9.5 12l1.8 1.8L15 10" />
    </>
  ),
  handshake: (
    <>
      <path d="M3 12l3-3 4 1 2-2 5 2 2-1 2 4" />
      <path d="M6 9l2 2" />
      <path d="M11 10l2 2" />
      <path d="M16 12l2 2" />
      <path d="M19 13l1 1" />
    </>
  ),
  building: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" />
      <path d="M10 21v-3h4v3" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M16 16l4.5 4.5" />
    </>
  ),
  "arrow-left": (
    <>
      <path d="M15 6l-6 6 6 6" />
    </>
  ),
  "arrow-right": (
    <>
      <path d="M9 6l6 6-6 6" />
    </>
  ),
};

export function Icon({ name, strokeWidth = 1.5, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {paths[name]}
    </svg>
  );
}
