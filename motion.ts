/**
 * Platform-agnostic motion tokens.
 * Durations in milliseconds. Easings as cubic-bezier arrays [x1, y1, x2, y2].
 */

export const duration = {
  fast: 150,
  normal: 200,
  slow: 300,
} as const;

export const easing = {
  standard: [0.4, 0, 0.2, 1] as const,
  glass: [0.25, 0.1, 0.25, 1] as const,
};

export const easingCSS = {
  standard: `cubic-bezier(${easing.standard.join(", ")})`,
  glass: `cubic-bezier(${easing.glass.join(", ")})`,
} as const;
