/**
 * Platform-agnostic shadow tokens.
 * Web: CSS box-shadow strings. React Native: shadow* properties.
 */

export interface ShadowValue {
  css: string;
  native: {
    shadowColor: string;
    shadowOffset: { width: number; height: number };
    shadowOpacity: number;
    shadowRadius: number;
    elevation: number;
  };
}

const lightBase = "28, 25, 23";

export const lightShadows: Record<string, ShadowValue> = {
  sm: {
    css: `0 1px 2px rgba(${lightBase}, 0.04)`,
    native: {
      shadowColor: "#1c1917",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.04,
      shadowRadius: 2,
      elevation: 1,
    },
  },
  md: {
    css: `0 4px 6px -1px rgba(${lightBase}, 0.06), 0 2px 4px -2px rgba(${lightBase}, 0.04)`,
    native: {
      shadowColor: "#1c1917",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.06,
      shadowRadius: 6,
      elevation: 3,
    },
  },
  lg: {
    css: `0 10px 15px -3px rgba(${lightBase}, 0.06), 0 4px 6px -4px rgba(${lightBase}, 0.04)`,
    native: {
      shadowColor: "#1c1917",
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.06,
      shadowRadius: 15,
      elevation: 6,
    },
  },
};

export const darkShadows: Record<string, ShadowValue> = {
  sm: {
    css: "0 1px 2px rgba(0, 0, 0, 0.2)",
    native: {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.2,
      shadowRadius: 2,
      elevation: 1,
    },
  },
  md: {
    css: "0 4px 6px -1px rgba(0, 0, 0, 0.25), 0 2px 4px -2px rgba(0, 0, 0, 0.2)",
    native: {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.25,
      shadowRadius: 6,
      elevation: 3,
    },
  },
  lg: {
    css: "0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -4px rgba(0, 0, 0, 0.2)",
    native: {
      shadowColor: "#000000",
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.3,
      shadowRadius: 15,
      elevation: 6,
    },
  },
};
