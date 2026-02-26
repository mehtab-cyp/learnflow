## Packages
framer-motion | Page transitions, bottom sheet animations, and swipeable elements

## Notes
Tailwind Config - extend fontFamily and colors:
theme: {
  extend: {
    fontFamily: {
      display: ["var(--font-display)"],
      sans: ["var(--font-sans)"],
    },
    colors: {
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
      accent: {
        DEFAULT: "hsl(var(--accent))",
        foreground: "hsl(var(--accent-foreground))",
      },
      surface1: "hsl(var(--surface1))",
      surface2: "hsl(var(--surface2))",
    }
  }
}
Auth is handled via Replit Auth on the backend (/api/me, /api/login).
