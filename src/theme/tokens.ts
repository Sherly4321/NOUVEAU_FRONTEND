/**
 * Design system du frontend A — source unique des couleurs, typographies,
 * espacements, tailles et points de rupture (voir docs/DESIGN_SYSTEM.md).
 * Aucune couleur hexadécimale ne doit apparaître hors de ce fichier.
 */

export const COLORS = {
  // Marque
  primary: "#2563EB",
  primaryDark: "#1D4ED8",
  primaryLight: "#60A5FA",
  accent: "#1E40AF",

  // Fonds et surfaces
  background: "#FFFFFF",
  surface: "#F8FAFC",
  surfaceMuted: "#F1F5F9",

  // Textes
  text: "#1E293B",
  textSecondary: "#64748B",
  textLight: "#94A3B8",
  textInverse: "#FFFFFF",

  // États
  success: "#059669",
  error: "#DC2626",
  warning: "#D97706",
  pending: "#F59E0B",
  info: "#2563EB",
  outage: "#64748B",

  // Fonds d'état
  successBg: "#ECFDF5",
  errorBg: "#FEF2F2",
  warningBg: "#FFFBEB",
  infoBg: "#EFF6FF",

  // Bordures
  border: "#E2E8F0",
  borderStrong: "#CBD5E1",

  overlay: "rgba(15, 23, 42, 0.5)",
  shadow: "#000000",
} as const;

/** Couleurs d'identité des modules (icônes, en-têtes) ; jamais pour un état. */
export const ACCENTS = {
  indigo: "#4361EE",
  violet: "#7209B7",
  deepIndigo: "#3A0CA3",
  magenta: "#B5179E",
  rose: "#F72585",
  teal: "#38A3A5",
  cyan: "#4CC9F0",
  sky: "#0EA5E9",
  ocean: "#0891B2",
  orange: "#F77F00",
  slate: "#64748B",
} as const;

/** Ajoute une transparence (00-FF) à une couleur hexadécimale du thème. */
export const withAlpha = (hex: string, alpha: string): string => `${hex}${alpha}`;

export const SPACING = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const;

export const RADIUS = { sm: 8, md: 12, lg: 16, xl: 20, full: 9999 } as const;

export const FONT_SIZES = { xs: 12, sm: 14, md: 16, lg: 18, xl: 20, xxl: 24, display: 32 } as const;

export const TYPOGRAPHY = {
  display: { fontSize: FONT_SIZES.display, fontWeight: "800", lineHeight: 40 },
  title: { fontSize: FONT_SIZES.xl, fontWeight: "700", lineHeight: 28 },
  subtitle: { fontSize: FONT_SIZES.lg, fontWeight: "600", lineHeight: 24 },
  body: { fontSize: FONT_SIZES.md, fontWeight: "400", lineHeight: 22 },
  bodyStrong: { fontSize: FONT_SIZES.md, fontWeight: "600", lineHeight: 22 },
  caption: { fontSize: FONT_SIZES.sm, fontWeight: "400", lineHeight: 20 },
  label: { fontSize: FONT_SIZES.xs, fontWeight: "600", lineHeight: 16 },
} as const;

/** Cible tactile minimale (accessibilité). */
export const TOUCH_MIN = 44;

export const BREAKPOINTS = { compact: 360, tablet: 600, desktop: 900 } as const;

export const SHADOWS = {
  card: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  raised: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 6,
  },
} as const;
