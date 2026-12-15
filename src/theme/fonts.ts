import { useFonts } from "expo-font";
import { FONTS } from "./tokens";

/**
 * Chargement des polices de l'identité A (licence SIL OFL, voir assets/fonts/OFL-*.txt) :
 * DM Serif Display pour les titres et montants, Manrope pour le texte.
 * En cas d'échec, l'application continue avec les polices du système.
 */
export function useAppFonts(): { ready: boolean } {
  const [loaded, error] = useFonts({
    [FONTS.serif]: require("../../assets/fonts/DMSerifDisplay-Regular.ttf"),
    [FONTS.serifItalic]: require("../../assets/fonts/DMSerifDisplay-Italic.ttf"),
    [FONTS.sans]: require("../../assets/fonts/Manrope-Regular.ttf"),
    [FONTS.sansSemi]: require("../../assets/fonts/Manrope-SemiBold.ttf"),
    [FONTS.sansBold]: require("../../assets/fonts/Manrope-Bold.ttf"),
  });
  return { ready: loaded || !!error };
}
