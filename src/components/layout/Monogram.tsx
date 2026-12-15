import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { PALETTE, TYPOGRAPHY } from "../../theme/tokens";

/** Monogramme de la plateforme : « M » serif dans un cadre or. */
export const Monogram: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <View style={[styles.box, { width: size, height: size }]}>
    <Text style={[styles.letter, { fontSize: size * 0.62, lineHeight: size * 0.8 }]}>M</Text>
  </View>
);

const styles = StyleSheet.create({
  box: { borderWidth: 1, borderColor: PALETTE.gold, alignItems: "center", justifyContent: "center" },
  letter: { fontFamily: TYPOGRAPHY.display.fontFamily, color: PALETTE.gold },
});
