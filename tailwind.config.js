/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0A0A0C",
          50: "#F5F3EF",
          900: "#0A0A0C",
        },
        surface: {
          DEFAULT: "#131417",
          2: "#1B1D21",
          3: "#212327",
        },
        border: {
          DEFAULT: "#26282D",
          hover: "#35383F",
        },
        ember: {
          DEFAULT: "#FF7A3D",
          hot: "#FFC178",
          dim: "#B4522A",
        },
        steel: {
          DEFAULT: "#6EE7DE",
          dim: "#3E8B86",
        },
        muted: "#9A9CA3",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      backgroundImage: {
        "ember-gradient": "linear-gradient(135deg, #FF7A3D 0%, #FFC178 100%)",
        "forge-radial":
          "radial-gradient(circle at 50% 0%, rgba(255,122,61,0.15) 0%, rgba(10,10,12,0) 60%)",
      },
      keyframes: {
        flicker: {
          "0%, 100%": { opacity: 1 },
          "45%": { opacity: 0.82 },
          "50%": { opacity: 0.95 },
          "55%": { opacity: 0.8 },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0px rgba(255,122,61,0)" },
          "50%": { boxShadow: "0 0 28px rgba(255,122,61,0.35)" },
        },
        "spark-travel": {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "ticker-scroll": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        flicker: "flicker 3.2s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2.8s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "ticker-scroll": "ticker-scroll 28s linear infinite",
        "spark-travel": "spark-travel 3.5s linear infinite",
      },
    },
  },
  plugins: [],
};
