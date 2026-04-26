import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        grey: "#292929",
        "grey-light": "#858585",
        blue: "#0000ff",
      },
      fontFamily: {
        body: ['"VT323"', '"Space Mono"', "monospace"],
        heading: ['"Archivo Black"', '"Arial Black"', '"Helvetica Neue"', "sans-serif"],
      },
      spacing: {
        margin: "var(--margin)",
        gutter: "var(--gutter)",
        screen: "100vh",
      },
      fontSize: {
        10: "0.625rem",
        12: "0.75rem",
        14: "0.875rem",
        16: "1rem",
        18: "1.125rem",
        20: "1.25rem",
        24: "1.5rem",
        36: "2.25rem",
        48: "3rem",
        60: "3.75rem",
        72: "4.5rem",
        84: "5.25rem",
        120: "7.5rem",
        180: "11.25rem",
      },
      zIndex: {
        scanline: "90",
        "over-scanline": "100",
        header: "101",
        transition: "110",
        loader: "120",
      },
      transitionDuration: {
        fast: "350ms",
        smooth: "700ms",
      },
      transitionTimingFunction: {
        "ease-in-out-cubic": "cubic-bezier(0.645, 0.045, 0.355, 1)",
        "ease-out-smooth": "cubic-bezier(0.23, 1, 0.320, 1)",
        "ease-out-bounce": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
      animation: {
        "fade-in-up": "fadeInUp 0.8s ease-out forwards",
        "fade-in-down": "fadeInDown 0.8s ease-out forwards",
        "slide-in-right": "slideInRight 0.8s ease-out forwards",
        "slide-in-left": "slideInLeft 0.8s ease-out forwards",
        "smooth-pulse": "smoothPulse 2s ease-in-out infinite",
        glow: "glow 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
