import { StyleSheet } from "react-native";

/**
 * Identité visuelle du frontend A — « Registre » (banque privée, livre de comptes).
 * Source unique des couleurs, polices, tailles et filets (voir docs/DESIGN_SYSTEM.md).
 * Aucune couleur hexadécimale ne doit apparaître hors de ce dossier.
 */

/** Palette de base. */
export const PALETTE = {
  ink: "#15191C",          // anthracite : texte, rail de navigation, bouton principal
  inkSoft: "#262C31",
  inkLine: "#343B41",
  emerald: "#0E3B2E",      // émeraude profond : marque, panneaux
  emeraldSoft: "#1D5642",
  gold: "#B08D4C",         // or : filets, indicateurs, accents
  goldSoft: "#D8C38E",
  copper: "#A4643A",       // cuivre : accent secondaire
  paper: "#F4EFE4",        // papier crème : fond
  paperDeep: "#EAE2D1",
  sheet: "#FBF8F1",        // feuillet : surfaces
  line: "#D9CFBA",
  lineStrong: "#B5A88C",
  bordeaux: "#7A2631",
  ochre: "#A8741A",
  slate: "#5B6670",
  pine: "#1F6B4F",
} as const;

/** Rôles de couleur utilisés par les composants. */
export const COLORS = {
  primary: PALETTE.emerald,
  primaryDark: PALETTE.ink,
  accent: PALETTE.gold,

  background: PALETTE.sheet,
  surface: PALETTE.paper,
  surfaceMuted: PALETTE.paperDeep,
  rail: PALETTE.ink,

  text: PALETTE.ink,
  textSecondary: "#5A584F",
  textLight: "#8D8778",
  textInverse: PALETTE.paper,
  textOnDark: "#CFC8B8",

  success: PALETTE.pine,
  error: PALETTE.bordeaux,
  warning: PALETTE.ochre,
  pending: PALETTE.ochre,
  info: PALETTE.emeraldSoft,
  outage: PALETTE.slate,

  successBg: "#E6EFE8",
  errorBg: "#F3E4E2",
  warningBg: "#F4EAD3",
  infoBg: "#E3ECE6",

  border: PALETTE.line,
  borderStrong: PALETTE.lineStrong,

  overlay: "rgba(21, 25, 28, 0.72)",
} as const;

/** Couleurs de section (sobres) — remplacent les couleurs vives par module. */
export const SECTION_COLORS = {
  operations: PALETTE.emerald,
  caisses: PALETTE.gold,
  restitution: PALETTE.copper,
  parametrage: PALETTE.slate,
  membre: PALETTE.emerald,
  transverse: PALETTE.ink,
} as const;

/** Ajoute une transparence (00-FF) à une couleur hexadécimale du thème. */
export const withAlpha = (hex: string, alpha: string): string => `${hex}${alpha}`;

/** Polices chargées par src/theme/fonts.ts (licence OFL, assets/fonts). */
export const FONTS = {
  serif: "DMSerifDisplay",
  serifItalic: "DMSerifDisplay-Italic",
  sans: "Manrope",
  sansSemi: "Manrope-SemiBold",
  sansBold: "Manrope-Bold",
} as const;

export const SPACING = { xs: 4, sm: 8, md: 16, lg: 24, xl: 40, xxl: 64 } as const;

/** Angles vifs : l'identité A refuse les grands arrondis. */
export const RADIUS = { none: 0, sm: 2, md: 3, lg: 4, full: 9999 } as const;

export const RULE = { hair: StyleSheet.hairlineWidth, thin: 1, gold: 2 } as const;

export const TYPOGRAPHY = {
  display: { fontFamily: FONTS.serif, fontSize: 40, lineHeight: 46 },
  title: { fontFamily: FONTS.serif, fontSize: 30, lineHeight: 36 },
  subtitle: { fontFamily: FONTS.serif, fontSize: 21, lineHeight: 27 },
  quote: { fontFamily: FONTS.serifItalic, fontSize: 19, lineHeight: 26 },
  body: { fontFamily: FONTS.sans, fontSize: 15, lineHeight: 23 },
  bodyStrong: { fontFamily: FONTS.sansSemi, fontSize: 15, lineHeight: 23 },
  caption: { fontFamily: FONTS.sans, fontSize: 13, lineHeight: 19 },
  /** Petites capitales espacées (libellés, boutons, étiquettes). */
  label: { fontFamily: FONTS.sansBold, fontSize: 11, lineHeight: 15, letterSpacing: 1.6, textTransform: "uppercase" },
  /** Ligne de surtitre (« ESPACE D'ADMINISTRATION · L13 »). */
  eyebrow: { fontFamily: FONTS.sansBold, fontSize: 11, lineHeight: 15, letterSpacing: 2.6, textTransform: "uppercase" },
  /** Montants : serif, chiffres tabulaires alignables. */
  figure: { fontFamily: FONTS.serif, fontSize: 22, lineHeight: 28, fontVariant: ["tabular-nums"] as ("tabular-nums")[] },
  index: { fontFamily: FONTS.serif, fontSize: 22, lineHeight: 26 },
} as const;

/** Cible tactile minimale (accessibilité). */
export const TOUCH_MIN = 44;

export const BREAKPOINTS = { compact: 360, tablet: 600, rail: 820, desktop: 1100 } as const;

/** Largeur du rail de navigation latéral (tablette paysage et bureau). */
export const RAIL_WIDTH = 264;
