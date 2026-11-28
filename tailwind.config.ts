import type { Config } from "tailwindcss";

/**
 * Design tokens extracted from the reference site (equitifyasset.com).
 * Colours map 1:1 to the Framer `--token-*` custom properties found in the
 * original stylesheet so the recreation stays faithful and re-skinnable.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    // Fixed breakpoints mirror the reference (Framer) build exactly.
    screens: {
      desktop: "1200px",
      tablet: "720px",
      mobile: "0px",
    },
    extend: {
      colors: {
        paper: "#FBFBFB",
        ink: "#0A0501",
        accent: "#C83E07",
        muted: "#534F4D",
        line: "#E2E2E2",
        cream: "#F4F4E8",
        lime: "#D1FF00",
        grey: {
          1: "#686868",
          2: "#B8B8B8",
          3: "#BCBCBC",
          4: "#4C4C4C",
          5: "#6F6E73",
        },
        night: {
          1: "#050505",
          2: "#121212",
          3: "#1C1E19",
        },
      },
      fontFamily: {
        sans: ['"Aspekta Variable Variable"', "sans-serif"],
      },
      maxWidth: {
        shell: "1920px",
      },
      borderRadius: {
        pill: "40px",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.44, 0, 0.56, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
