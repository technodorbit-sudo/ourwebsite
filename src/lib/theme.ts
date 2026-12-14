export type AccentId =
  | "orbit"
  | "jade"
  | "ember"
  | "rose"
  | "sky"
  | "graphite";

export type ThemeMode = "dark" | "light";

export interface AccentPreset {
  id: AccentId;
  name: string;
  description: string;
  swatch: string;
  shader: {
    dark: {
      primary: [number, number, number];
      secondary: [number, number, number];
      orbit: [number, number, number];
    };
    light: {
      primary: [number, number, number];
      secondary: [number, number, number];
      orbit: [number, number, number];
    };
  };
}

export const ACCENT_PRESETS: readonly AccentPreset[] = [
  {
    id: "orbit",
    name: "Orbit",
    description: "Cyan and aqua",
    swatch: "#00D9FF",
    shader: {
      dark: {
        primary: [0.0, 0.68, 0.84],
        secondary: [0.0, 0.78, 0.64],
        orbit: [0.058, 0.235, 0.55],
      },
      light: {
        primary: [0.01, 0.52, 0.78],
        secondary: [0.02, 0.59, 0.41],
        orbit: [0.11, 0.31, 0.85],
      },
    },
  },
  {
    id: "jade",
    name: "Jade",
    description: "Aurora green",
    swatch: "#3DF29C",
    shader: {
      dark: {
        primary: [0.22, 0.86, 0.56],
        secondary: [0.0, 0.78, 0.64],
        orbit: [0.04, 0.42, 0.34],
      },
      light: {
        primary: [0.02, 0.59, 0.41],
        secondary: [0.01, 0.47, 0.34],
        orbit: [0.06, 0.46, 0.43],
      },
    },
  },
  {
    id: "ember",
    name: "Ember",
    description: "Warm orange",
    swatch: "#FF8042",
    shader: {
      dark: {
        primary: [0.95, 0.48, 0.24],
        secondary: [0.98, 0.68, 0.28],
        orbit: [0.68, 0.22, 0.05],
      },
      light: {
        primary: [0.92, 0.35, 0.05],
        secondary: [0.85, 0.47, 0.02],
        orbit: [0.6, 0.2, 0.07],
      },
    },
  },
  {
    id: "rose",
    name: "Rose",
    description: "Pink and coral",
    swatch: "#FF5E9E",
    shader: {
      dark: {
        primary: [0.96, 0.34, 0.58],
        secondary: [0.98, 0.51, 0.48],
        orbit: [0.65, 0.1, 0.34],
      },
      light: {
        primary: [0.88, 0.11, 0.45],
        secondary: [0.92, 0.28, 0.6],
        orbit: [0.61, 0.09, 0.3],
      },
    },
  },
  {
    id: "sky",
    name: "Sky",
    description: "Night blue",
    swatch: "#5A95FF",
    shader: {
      dark: {
        primary: [0.35, 0.58, 0.96],
        secondary: [0.22, 0.74, 0.95],
        orbit: [0.11, 0.31, 0.85],
      },
      light: {
        primary: [0.15, 0.39, 0.92],
        secondary: [0.01, 0.52, 0.78],
        orbit: [0.12, 0.25, 0.69],
      },
    },
  },
  {
    id: "graphite",
    name: "Graphite",
    description: "No hue at all",
    swatch: "#C8CDD6",
    shader: {
      dark: {
        primary: [0.68, 0.72, 0.77],
        secondary: [0.54, 0.58, 0.64],
        orbit: [0.26, 0.3, 0.36],
      },
      light: {
        primary: [0.3, 0.33, 0.39],
        secondary: [0.42, 0.45, 0.5],
        orbit: [0.22, 0.25, 0.32],
      },
    },
  },
] as const;

export const DEFAULT_ACCENT: AccentId = "orbit";
export const DEFAULT_THEME_MODE: ThemeMode = "dark";

export function getAccentPreset(id: AccentId): AccentPreset {
  return ACCENT_PRESETS.find((item) => item.id === id) ?? ACCENT_PRESETS[0];
}
