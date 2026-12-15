/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#CBFF48", "on-primary": "#09120F", mint: "#8BFFC0", violet: "#BB91FC",
        surface: "#09120F", "on-surface": "#F0F0E9", "surface-deep": "#081410", "surface-base": "#151614",
        "surface-container": "#20332A", "surface-purple": "#332742", "on-surface-muted": "#BFC3B4", outline: "#35423B",
        "folder-pearl": "#D8A5AE", "folder-media": "#38526E", "folder-belong": "#BCA680", "folder-smile": "#96BDD5",
        "folder-pilgrimage": "#A78B62", "folder-steps": "#446882", "folder-soft": "#C8AD98",
      },
      borderRadius: { xs: "4px", sm: "8px", DEFAULT: "12px", md: "16px", lg: "20px", xl: "28px" },
      spacing: { xs: "4px", sm: "8px", md: "16px", lg: "24px", xl: "32px", "2xl": "48px", "3xl": "64px", section: "96px", "page-desktop": "60px", "page-mobile": "16px" },
      fontFamily: { display: ["var(--f-sans)", "sans-serif"], headline: ["var(--f-sans)", "sans-serif"], body: ["var(--f-sans)", "sans-serif"], label: ["var(--f-sans)", "sans-serif"], serif: ["var(--f-serif)", "serif"], mono: ["var(--f-mono)", "monospace"] },
      fontSize: {
        "display-xl": ["72px", { lineHeight: "76px", letterSpacing: "-2px", fontWeight: "800" }],
        "display-xl-mobile": ["38px", { lineHeight: "42px", letterSpacing: "-0.8px", fontWeight: "800" }],
        "serif-xl": ["80px", { lineHeight: "82px", letterSpacing: "-1px", fontWeight: "400" }],
        "serif-xl-mobile": ["40px", { lineHeight: "42px", letterSpacing: "-0.5px", fontWeight: "400" }],
        "display-lg": ["56px", { lineHeight: "62px", letterSpacing: "-1.5px", fontWeight: "800" }],
        "display-lg-mobile": ["34px", { lineHeight: "38px", letterSpacing: "-0.8px", fontWeight: "800" }],
        "headline-lg": ["40px", { lineHeight: "46px", letterSpacing: "-0.8px", fontWeight: "700" }],
        "headline-lg-mobile": ["28px", { lineHeight: "34px", letterSpacing: "-0.5px", fontWeight: "700" }],
        "headline-md": ["28px", { lineHeight: "34px", letterSpacing: "-0.4px", fontWeight: "700" }],
        "title-lg": ["22px", { lineHeight: "28px", letterSpacing: "-0.2px", fontWeight: "700" }],
        "title-md": ["18px", { lineHeight: "24px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "label-lg": ["15px", { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "600" }],
        "mono-md": ["13px", { lineHeight: "18px", letterSpacing: "1.4px", fontWeight: "500" }],
        "mono-sm": ["12px", { lineHeight: "16px", letterSpacing: "1.4px", fontWeight: "500" }],
      },
      transitionTimingFunction: { spring: "cubic-bezier(0.23, 1, 0.32, 1)", move: "cubic-bezier(0.77, 0, 0.175, 1)" },
    },
  },
  plugins: [],
};
