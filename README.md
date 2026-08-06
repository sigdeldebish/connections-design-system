# Connections Design System (Tokens Only)

Shared design tokens for the Connections platform. Used by **connections-frontend-app** (web) and **connections-mobile-app** (native). No React components are included.

## Contents

- **colors** — Light and dark color themes (surfaces, text, border, accent, semantic)
- **spacing** — 4px grid (0–24)
- **typography** — Font family, size, line height, weight
- **radius** — Border radius tokens
- **shadow** — Light and dark shadow definitions (CSS + React Native native)
- **motion** — Duration and easing
- **glass** — Liquid glass / translucent surface tokens

## Usage

### Web (Vite/React)

Import via the frontend’s adapter (which uses this package):

```ts
import { lightColors, darkColors, spacing } from "connections-design-system";
// or from the frontend’s re-export:
import { lightColors, spacing } from "@/design-tokens";
```

The frontend’s `web-tokens.ts` turns these into CSS variables and Tailwind theme.

### Mobile (Expo/React Native)

Use the native theme helper and context:

```ts
import { useTheme } from "../theme/ThemeContext";
// or tokens directly:
import { lightTheme, darkTheme } from "connections-design-system/native-theme";
```

`useTheme()` returns a `NativeTheme` keyed by `colors`, `spacing`, `font`, `radius`, `shadows`, `motion`, `glass`. Use it for all UI so the app stays aligned with the web and supports dark/light.

## Dependency

Both apps depend on this package via workspace path:

```json
"connections-design-system": "file:../connections-design-system"
```

Do not add React or platform-specific runtimes to this package.
