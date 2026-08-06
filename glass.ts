/**
 * Liquid glass tokens. Platform-agnostic values for translucent surfaces.
 */

export interface GlassTheme {
  bg: { subtle: string; medium: string; strong: string };
  blur: { subtle: number; medium: number; strong: number };
  border: { primary: string; subtle: string };
  shadow: { css: string; lg: string };
  overlay: { bg: string; blur: number };
}

export const lightGlass: GlassTheme = {
  bg: {
    subtle: "rgba(255, 255, 255, 0.88)",
    medium: "rgba(255, 255, 255, 0.94)",
    strong: "rgba(255, 255, 255, 0.98)",
  },
  blur: { subtle: 8, medium: 12, strong: 20 },
  border: {
    primary: "rgba(22, 101, 52, 0.75)",
    subtle: "rgba(22, 101, 52, 0.5)",
  },
  shadow: {
    css: "0 4px 16px rgba(22, 101, 52, 0.1), 0 1px 3px rgba(28, 25, 23, 0.08)",
    lg: "0 8px 32px rgba(22, 101, 52, 0.12), 0 2px 8px rgba(28, 25, 23, 0.08)",
  },
  overlay: { bg: "rgba(28, 25, 23, 0.2)", blur: 4 },
};

export const darkGlass: GlassTheme = {
  bg: {
    subtle: "rgba(41, 37, 36, 0.6)",
    medium: "rgba(41, 37, 36, 0.75)",
    strong: "rgba(41, 37, 36, 0.9)",
  },
  blur: lightGlass.blur,
  border: {
    primary: "rgba(255, 255, 255, 0.1)",
    subtle: "rgba(255, 255, 255, 0.05)",
  },
  shadow: {
    css: "0 4px 16px rgba(0, 0, 0, 0.2), 0 1px 3px rgba(0, 0, 0, 0.15)",
    lg: "0 8px 32px rgba(0, 0, 0, 0.3), 0 2px 8px rgba(0, 0, 0, 0.2)",
  },
  overlay: { bg: "rgba(0, 0, 0, 0.3)", blur: 4 },
};
