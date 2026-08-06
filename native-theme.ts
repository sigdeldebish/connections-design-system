/**
 * React Native theme export. Use with useColorScheme() or a theme context.
 * Import from 'connections-design-system/native'.
 */

import type { ColorTheme } from "./colors";
import type { ShadowValue } from "./shadow";
import type { GlassTheme } from "./glass";
import { lightColors, darkColors } from "./colors";
import { spacing } from "./spacing";
import { fontFamily, fontSize, lineHeight, fontWeight } from "./typography";
import { radius } from "./radius";
import { lightShadows, darkShadows } from "./shadow";
import { duration, easing } from "./motion";
import { lightGlass, darkGlass } from "./glass";

export type { ColorTheme } from "./colors";
export type { ShadowValue } from "./shadow";
export type { GlassTheme } from "./glass";

export interface NativeTheme {
  colors: ColorTheme;
  spacing: typeof spacing;
  font: {
    family: typeof fontFamily;
    size: typeof fontSize;
    lineHeight: typeof lineHeight;
    weight: typeof fontWeight;
  };
  radius: typeof radius;
  shadows: Record<string, ShadowValue>;
  motion: { duration: typeof duration; easing: typeof easing };
  glass: GlassTheme;
}

export const lightTheme: NativeTheme = {
  colors: lightColors,
  spacing,
  font: { family: fontFamily, size: fontSize, lineHeight, weight: fontWeight },
  radius,
  shadows: lightShadows,
  motion: { duration, easing },
  glass: lightGlass,
};

export const darkTheme: NativeTheme = {
  colors: darkColors,
  spacing,
  font: { family: fontFamily, size: fontSize, lineHeight, weight: fontWeight },
  radius,
  shadows: darkShadows,
  motion: { duration, easing },
  glass: darkGlass,
};
