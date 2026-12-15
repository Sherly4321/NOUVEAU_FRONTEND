import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, PALETTE, SPACING, TYPOGRAPHY } from "../../theme/tokens";
import { Button } from "./Button";

export interface EmptyStateProps {
  title: string;
  message?: string;
  /** Conservé pour compatibilité ; l'identité A n'affiche pas d'icône. */
  icon?: keyof typeof Ionicons.glyphMap;
  actionLabel?: string;
  onAction?: () => void;
}

/** État vide : page de registre vierge, titre en serif italique. */
export const EmptyState: React.FC<EmptyStateProps> = ({ title, message, actionLabel, onAction }) => (
  <View style={styles.wrap}>
    <Text style={styles.mark}>—</Text>
    <Text style={styles.title}>{title}</Text>
    {message ? <Text style={styles.message}>{message}</Text> : null}
    {actionLabel && onAction ? <Button title={actionLabel} variant="secondary" size="sm" onPress={onAction} style={styles.action} /> : null}
  </View>
);

const styles = StyleSheet.create({
  wrap: { alignItems: "center", paddingVertical: SPACING.xl, paddingHorizontal: SPACING.lg, borderTopWidth: 1, borderBottomWidth: 1, borderColor: COLORS.border },
  mark: { ...TYPOGRAPHY.title, color: PALETTE.gold },
  title: { ...TYPOGRAPHY.quote, color: COLORS.text, textAlign: "center" },
  message: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary, textAlign: "center", marginTop: SPACING.xs },
  action: { marginTop: SPACING.md },
});
