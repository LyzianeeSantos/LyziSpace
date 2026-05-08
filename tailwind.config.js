import animate from "tailwindcss-animate";
var config = {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                background: "#050505",
                foreground: "#f6f1e8",
                card: "#0d0d0f",
                accent: {
                    DEFAULT: "#d6a55d",
                    soft: "#f1d7a9",
                    deep: "#7f5a24",
                },
            },
            fontFamily: {
                display: ["'Cormorant Garamond'", "Georgia", "serif"],
                sans: ["Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
            },
            boxShadow: {
                glow: "0 0 0 1px rgba(214,165,93,0.14), 0 20px 60px rgba(0,0,0,0.45), 0 0 34px rgba(214,165,93,0.18)",
                "glow-soft": "0 12px 30px rgba(214,165,93,0.12)",
            },
            backgroundImage: {
                "hero-radial": "radial-gradient(circle at top, rgba(214,165,93,0.16), transparent 42%), radial-gradient(circle at 80% 10%, rgba(61,122,255,0.1), transparent 32%), linear-gradient(180deg, #050505 0%, #09090b 48%, #050505 100%)",
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translate3d(0, 0, 0)" },
                    "50%": { transform: "translate3d(0, -12px, 0)" },
                },
                pulseGlow: {
                    "0%, 100%": { boxShadow: "0 0 0 1px rgba(214,165,93,0.22), 0 0 20px rgba(214,165,93,0.18)" },
                    "50%": { boxShadow: "0 0 0 1px rgba(214,165,93,0.34), 0 0 34px rgba(214,165,93,0.28)" },
                },
                blink: {
                    "0%, 49%": { opacity: "1" },
                    "50%, 100%": { opacity: "0" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "200% 0" },
                    "100%": { backgroundPosition: "-200% 0" },
                },
            },
            animation: {
                float: "float 8s ease-in-out infinite",
                glow: "pulseGlow 4s ease-in-out infinite",
                blink: "blink 1s steps(2, start) infinite",
                shimmer: "shimmer 12s linear infinite",
            },
            borderRadius: {
                "2xl": "1.5rem",
                "3xl": "2rem",
            },
        },
    },
    plugins: [animate],
};
export default config;
