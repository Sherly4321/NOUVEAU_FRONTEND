import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme/tokens";

/** Montant ou chiffre clé : libellé en capitales, valeur serif à chiffres tabulaires. */
export const Figure: React.FC<{ label: string; value: string; align?: "left" | "right"; large?: boolean }> = ({ label, value, align = "left", large = false }) => (
  <View style={{ alignItems: align === "right" ? "flex-end" : "flex-start" }}>
    <Text style={styles.label}>{label}</Text>
    <Text style={[styles.value, large && styles.large]}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  label: { ...TYPOGRAPHY.label, color: COLORS.textSecondary, marginBottom: SPACING.xs },
  value: { ...TYPOGRAPHY.figure, color: COLORS.text },
  large: { ...TYPOGRAPHY.display },
});
