import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, TYPOGRAPHY, withAlpha } from "../../theme/tokens";
import { Button } from "./Button";

export interface EmptyStateProps {
  title: string;
  message?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  actionLabel?: string;
  onAction?: () => void;
}

/** État vide commun : aucune donnée, sans être une erreur. */
export const EmptyState: React.FC<EmptyStateProps> = ({ title, message, icon = "file-tray-outline", actionLabel, onAction }) => (
  <View style={styles.wrap}>
    <View style={styles.iconCircle}>
      <Ionicons name={icon} size={36} color={COLORS.textLight} />
    </View>
    <Text style={styles.title}>{title}</Text>
    {message ? <Text style={styles.message}>{message}</Text> : null}
    {actionLabel && onAction ? <Button title={actionLabel} variant="secondary" size="sm" onPress={onAction} style={styles.action} /> : null}
  </View>
);

const styles = StyleSheet.create({
  wrap: { alignItems: "center", paddingVertical: SPACING.xxl, paddingHorizontal: SPACING.xl },
  iconCircle: {
    width: 72, height: 72, borderRadius: 36, alignItems: "center", justifyContent: "center",
    backgroundColor: withAlpha(COLORS.textLight, "1A"), marginBottom: SPACING.md,
  },
  title: { ...TYPOGRAPHY.subtitle, color: COLORS.text, textAlign: "center" },
  message: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary, textAlign: "center", marginTop: SPACING.xs },
  action: { marginTop: SPACING.md },
});
