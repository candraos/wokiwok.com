/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        lg: "1.5rem",
        xl: "2rem",
      },
    },
    extend: {
      colors: {
        paper: "#efe6d6",
        clay: "#d7c3a3",
        gold: "#d1b575",
        ember: "#a2292f",
        ink: "#171411",
        smoke: "#30251b",
        pine: "#293229",
      },
      fontFamily: {
        body: ["var(--font-body)"],
        display: ["var(--font-display)"],
        accent: ["var(--font-accent)"],
      },
      boxShadow: {
        soft: "0 20px 60px rgba(23, 20, 17, 0.12)",
        panel: "0 20px 50px rgba(23, 20, 17, 0.22)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
      },
      backgroundImage: {
        "paper-texture":
          "radial-gradient(circle at top, rgba(255,255,255,0.24), transparent 30%), linear-gradient(135deg, rgba(162,41,47,0.05), rgba(209,181,117,0.08))",
        "dark-radial":
          "radial-gradient(circle at top, rgba(209,181,117,0.16), transparent 35%), linear-gradient(180deg, rgba(23,20,17,0.96), rgba(23,20,17,1))",
      },
    },
  },
  plugins: [],
};

export default config;
