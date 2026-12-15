import { useWindowDimensions } from "react-native";
import { BREAKPOINTS, SPACING } from "./tokens";

/**
 * Comportement responsive commun.
 * - hasRail : rail de navigation latéral (≥ 820) ; sinon barre supérieure + menu plein écran.
 * - pagePadding / contentMaxWidth : marges et largeur de lecture du contenu.
 */
export function useResponsive() {
  const { width, height } = useWindowDimensions();
  const isCompact = width < BREAKPOINTS.compact;
  const isTablet = width >= BREAKPOINTS.tablet;
  const hasRail = width >= BREAKPOINTS.rail;
  const isDesktop = width >= BREAKPOINTS.desktop;

  const pagePadding = isCompact ? SPACING.md : hasRail ? SPACING.xl : SPACING.lg;
  /** Largeur de lecture, à la manière d'un document. */
  const contentMaxWidth = isDesktop ? 920 : undefined;
  /** Colonnes conseillées pour un sommaire ou un tableau. */
  const columns = isDesktop ? 2 : 1;

  return { width, height, isCompact, isTablet, hasRail, isDesktop, pagePadding, contentMaxWidth, columns };
}
