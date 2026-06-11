/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#07162f",
          900: "#0b1f3f",
          800: "#102a52",
<<<<<<< HEAD
          700: "#173966"
        },
        copper: {
=======
          700: "#173966",
          600: "#1f4680"
        },
        copper: {
          400: "#d98a4a",
>>>>>>> cbcf71b (Initial commit)
          500: "#c66a2e",
          600: "#a95225",
          700: "#86411f"
        },
        hydrogen: {
<<<<<<< HEAD
          300: "#7be7ff",
          400: "#35c7f3",
          500: "#159fd1"
=======
          200: "#a8f0ff",
          300: "#7be7ff",
          400: "#35c7f3",
          500: "#159fd1",
          600: "#0e7fa8"
>>>>>>> cbcf71b (Initial commit)
        },
        paper: "#f8f5ee",
        line: "#d9d5cb"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
        mono: ["SFMono-Regular", "Consolas", "Liberation Mono", "monospace"]
      },
<<<<<<< HEAD
      boxShadow: {
        academic: "0 18px 50px rgba(7, 22, 47, 0.12)",
        card: "0 10px 30px rgba(7, 22, 47, 0.10)"
=======
      fontSize: {
        xs: ["0.75rem", { lineHeight: "1rem" }],
        sm: ["0.875rem", { lineHeight: "1.25rem" }],
        base: ["1rem", { lineHeight: "1.5rem" }],
        lg: ["1.125rem", { lineHeight: "1.75rem" }],
        xl: ["1.25rem", { lineHeight: "1.75rem" }],
        "2xl": ["1.5rem", { lineHeight: "2rem" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
        "4xl": ["2.25rem", { lineHeight: "2.5rem" }],
        "5xl": ["3rem", { lineHeight: "1" }],
        "6xl": ["3.75rem", { lineHeight: "1" }],
        "7xl": ["4.5rem", { lineHeight: "1" }]
      },
      borderRadius: {
        sm: "0.375rem",
        md: "0.5rem",
        lg: "0.75rem",
        xl: "1rem",
        "2xl": "1.25rem",
        hero: "1.5rem"
      },
      boxShadow: {
        academic: "0 18px 50px rgba(7, 22, 47, 0.12)",
        card: "0 10px 30px rgba(7, 22, 47, 0.10)",
        glow: "0 0 20px rgba(123, 231, 255, 0.15)",
        "copper-glow": "0 0 20px rgba(198, 106, 46, 0.15)",
        "elevation-1": "0 4px 12px rgba(7, 22, 47, 0.08)",
        "elevation-2": "0 8px 24px rgba(7, 22, 47, 0.12)",
        "elevation-3": "0 16px 40px rgba(7, 22, 47, 0.16)"
>>>>>>> cbcf71b (Initial commit)
      },
      backgroundImage: {
        "scientific-grid":
          "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
        "flame-band":
<<<<<<< HEAD
          "radial-gradient(circle at 20% 20%, rgba(53,199,243,0.22), transparent 32%), radial-gradient(circle at 82% 28%, rgba(198,106,46,0.34), transparent 34%), linear-gradient(135deg, #07162f 0%, #0b1f3f 48%, #14335d 100%)"
=======
          "radial-gradient(circle at 20% 20%, rgba(53,199,243,0.22), transparent 32%), radial-gradient(circle at 82% 28%, rgba(198,106,46,0.34), transparent 34%), linear-gradient(135deg, #07162f 0%, #0b1f3f 48%, #14335d 100%)",
        "pressure-wave":
          "radial-gradient(circle at 30% 30%, rgba(123, 231, 255, 0.1), transparent 40%), radial-gradient(circle at 70% 70%, rgba(198, 106, 46, 0.08), transparent 50%)",
        "flame-gradient":
          "linear-gradient(135deg, rgba(198, 106, 46, 0.2) 0%, rgba(53, 199, 243, 0.15) 100%)",
        "field-lines":
          "repeating-linear-gradient(90deg, transparent, transparent 35px, rgba(123, 231, 255, 0.03) 35px, rgba(123, 231, 255, 0.03) 70px)"
      },
      animation: {
        "fade-in": "fadeIn 0.6s",
        "slide-up": "slideUp 0.6s",
        "scale-in": "scaleIn 0.4s",
        "float": "float 3s ease-in-out infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite"
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" }
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" }
        }
      },
      transitionDuration: {
        fast: "150ms",
        moderate: "250ms",
        smooth: "400ms",
        slow: "600ms"
>>>>>>> cbcf71b (Initial commit)
      }
    }
  },
  plugins: []
};
