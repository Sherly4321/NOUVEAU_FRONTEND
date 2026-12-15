import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS, PALETTE, SPACING, TYPOGRAPHY } from "../../theme/tokens";
import { Button } from "./Button";
import { ModalCard } from "./ModalCard";

export interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Action destructrice ou irréversible : bouton bordeaux. */
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Confirmation explicite des actions critiques (exigence d'ergonomie du rapport). */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  visible, title, message, confirmLabel = "Confirmer", cancelLabel = "Annuler",
  destructive = false, loading = false, onConfirm, onCancel,
}) => (
  <ModalCard visible={visible} onRequestClose={onCancel} dismissable={!loading}>
    <Text style={[styles.eyebrow, destructive && { color: COLORS.error }]}>{destructive ? "Action à confirmer" : "Confirmation"}</Text>
    <Text style={styles.title} accessibilityRole="header">{title}</Text>
    {message ? <Text style={styles.message}>{message}</Text> : null}
    <View style={styles.actions}>
      <Button title={cancelLabel} variant="secondary" onPress={onCancel} disabled={loading} style={styles.action} />
      <Button title={confirmLabel} variant={destructive ? "danger" : "primary"} onPress={onConfirm} loading={loading} style={styles.action} />
    </View>
  </ModalCard>
);

const styles = StyleSheet.create({
  eyebrow: { ...TYPOGRAPHY.eyebrow, color: PALETTE.gold },
  title: { ...TYPOGRAPHY.subtitle, color: COLORS.text, marginTop: SPACING.sm },
  message: { ...TYPOGRAPHY.body, color: COLORS.textSecondary, marginTop: SPACING.sm },
  actions: { flexDirection: "row", gap: SPACING.sm, marginTop: SPACING.lg },
  action: { flex: 1 },
});
