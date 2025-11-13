/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // shadcn/ui colors
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },

        // Voluteer colors
        vlt: {
          // Brand colors
          primary: "#FBBF24",
          "primary-dark": "#EAB308",
          "primary-light": "#FDE68A",
          secondary: "#2563EB",
          "secondary-dark": "#1D4ED8",

          // Functional colors
          success: "#15803D",
          "success-light": "#DCFCE7",
          error: "#EF4444",
          "error-light": "#FEE2E2",
          "error-dark": "#B91C1C",
          warning: "#F59E0B",
          info: "#2563EB",

          // Category colors
          "category-environment-bg": "#DCFCE7",
          "category-environment-text": "#15803D",
          "category-community-bg": "#DBEAFE",
          "category-community-text": "#1D4ED8",
          "category-animals-bg": "#F3E8FF",
          "category-animals-text": "#7E22CE",

          // Grayscale
          "gray-50": "#F9FAFB",
          "gray-100": "#F3F4F6",
          "gray-200": "#E5E7EB",
          "gray-300": "#D1D5DB",
          "gray-400": "#9CA3AF",
          "gray-500": "#6B7280",
          "gray-600": "#4B5563",
          "gray-700": "#374151",
          "gray-900": "#111827",
          white: "#FFFFFF",

          // Semantic colors
          "text-primary": "#111827",
          "text-secondary": "#4B5563",
          "text-muted": "#6B7280",
          "text-disabled": "#9CA3AF",
          "text-inverse": "#FFFFFF",
          "bg-primary": "#FFFFFF",
          "bg-secondary": "#F9FAFB",
          "bg-tertiary": "#F3F4F6",
          "bg-hover": "#F9FAFB",
          "bg-active": "#F3F4F6",
          "border-default": "#E5E7EB",
          "border-strong": "#D1D5DB",
          "border-hover": "#FBBF24",
          "border-focus": "#FBBF24",
        },
      },
      spacing: {
        "vlt-1": "var(--space-1)",
        "vlt-2": "var(--space-2)",
        "vlt-3": "var(--space-3)",
        "vlt-4": "var(--space-4)",
        "vlt-6": "var(--space-6)",
        "vlt-8": "var(--space-8)",
        "vlt-12": "var(--space-12)",
        "vlt-16": "var(--space-16)",
      },
      fontSize: {
        // Base scale
        "vlt-xs": "var(--text-xs)",
        "vlt-sm": "var(--text-sm)",
        "vlt-base": "var(--text-base)",
        "vlt-lg": "var(--text-lg)",
        "vlt-xl": "var(--text-xl)",
        "vlt-2xl": "var(--text-2xl)",
        "vlt-3xl": "var(--text-3xl)",
        "vlt-4xl": "var(--text-4xl)",
        "vlt-5xl": "var(--text-5xl)",

        // Semantic headings
        "vlt-h1": "var(--heading-1-size)",
        "vlt-h2": "var(--heading-2-size)",
        "vlt-h3": "var(--heading-3-size)",
        "vlt-h4": "var(--heading-4-size)",
        "vlt-h5": "var(--heading-5-size)",
        "vlt-h6": "var(--heading-6-size)",

        // Semantic body
        "vlt-body": "var(--body-size)",
        "vlt-body-sm": "var(--body-sm-size)",
        "vlt-body-lg": "var(--body-lg-size)",

        // UI elements
        "vlt-button": "var(--button-size)",
        "vlt-caption": "var(--caption-size)",
        "vlt-label": "var(--label-size)",
        "vlt-overline": "var(--overline-size)",
      },
      fontWeight: {
        "vlt-light": "var(--font-light)",
        "vlt-normal": "var(--font-normal)",
        "vlt-medium": "var(--font-medium)",
        "vlt-semibold": "var(--font-semibold)",
        "vlt-bold": "var(--font-bold)",
        "vlt-extrabold": "var(--font-extrabold)",
      },
      lineHeight: {
        "vlt-none": "var(--leading-none)",
        "vlt-tight": "var(--leading-tight)",
        "vlt-snug": "var(--leading-snug)",
        "vlt-normal": "var(--leading-normal)",
        "vlt-relaxed": "var(--leading-relaxed)",
        "vlt-loose": "var(--leading-loose)",
      },
      letterSpacing: {
        "vlt-tighter": "var(--tracking-tighter)",
        "vlt-tight": "var(--tracking-tight)",
        "vlt-normal": "var(--tracking-normal)",
        "vlt-wide": "var(--tracking-wide)",
        "vlt-wider": "var(--tracking-wider)",
        "vlt-widest": "var(--tracking-widest)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
