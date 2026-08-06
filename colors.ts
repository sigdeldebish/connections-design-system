/**
 * Platform-agnostic color tokens. Single source of truth for web + React Native.
 * Raw hex/rgba values only. Theme variants: light (default) and dark.
 */

export interface ColorTheme {
  bg: {
    primary: string;
    elevated: string;
    surface: string;
    surfaceHover: string;
  };
  text: {
    primary: string;
    secondary: string;
    subtle: string;
    inverse: string;
  };
  border: {
    primary: string;
    subtle: string;
  };
  accent: {
    primary: string;
    hover: string;
    muted: string;
    subtle: string;
  };
  success: { primary: string; muted: string };
  warning: { primary: string; muted: string };
  danger: { primary: string; muted: string };
}

export const lightColors: ColorTheme = {
  bg: {
    primary: "#faf9f7",
    elevated: "#ffffff",
    surface: "#f5f4f2",
    surfaceHover: "#efeeeb",
  },
  text: {
    primary: "#1c1917",
    secondary: "#57534e",
    subtle: "#78716c",
    inverse: "#ffffff",
  },
  border: {
    primary: "#4d7c0f",
    subtle: "#65a30d",
  },
  accent: {
    primary: "#166534",
    hover: "#14532d",
    muted: "#86efac",
    subtle: "#bbf7d0",
  },
  success: { primary: "#15803d", muted: "#dcfce7" },
  warning: { primary: "#a16207", muted: "#fef9c3" },
  danger: { primary: "#b91c1c", muted: "#fee2e2" },
};

export const darkColors: ColorTheme = {
  bg: {
    primary: "#1c1917",
    elevated: "#292524",
    surface: "#292524",
    surfaceHover: "#44403c",
  },
  text: {
    primary: "#fafaf9",
    secondary: "#a8a29e",
    subtle: "#78716c",
    inverse: "#1c1917",
  },
  border: {
    primary: "#44403c",
    subtle: "#57534e",
  },
  accent: {
    primary: "#84cc16",
    hover: "#a3e635",
    muted: "#365314",
    subtle: "#1a2e05",
  },
  success: { primary: "#4ade80", muted: "#14532d" },
  warning: { primary: "#facc15", muted: "#422006" },
  danger: { primary: "#f87171", muted: "#450a0a" },
};
