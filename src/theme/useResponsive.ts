import { useWindowDimensions } from "react-native";
import { BREAKPOINTS, SPACING } from "./tokens";

/**
 * Comportement responsive commun : catégorie de largeur, colonnes de grille
 * conseillées et marge horizontale de page.
 */
export function useResponsive() {
  const { width, height } = useWindowDimensions();
  const isCompact = width < BREAKPOINTS.compact;
  const isTablet = width >= BREAKPOINTS.tablet;
  const isDesktop = width >= BREAKPOINTS.desktop;

  const gridColumns = isDesktop ? 4 : isTablet ? 3 : 2;
  const pagePadding = isCompact ? SPACING.sm : isTablet ? SPACING.xl : SPACING.md;
  /** Largeur maximale du contenu sur grand écran (web, tablette). */
  const contentMaxWidth = isDesktop ? 1100 : undefined;

  return { width, height, isCompact, isTablet, isDesktop, gridColumns, pagePadding, contentMaxWidth };
}
