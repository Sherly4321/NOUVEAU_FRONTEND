import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme/tokens";

export interface LoaderProps {
  label?: string;
  fullScreen?: boolean;
}

/** Indicateur de chargement commun. */
export const Loader: React.FC<LoaderProps> = ({ label = "Chargement…", fullScreen = false }) => (
  <View style={[styles.wrap, fullScreen && styles.full]} accessibilityRole="progressbar" accessibilityLabel={label}>
    <ActivityIndicator size="large" color={COLORS.primary} />
    {label ? <Text style={styles.label}>{label}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  wrap: { alignItems: "center", justifyContent: "center", paddingVertical: SPACING.xl },
  full: { flex: 1, backgroundColor: COLORS.background },
  label: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary, marginTop: SPACING.sm },
});
