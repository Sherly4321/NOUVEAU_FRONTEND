import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, TYPOGRAPHY, withAlpha } from "../../theme/tokens";
import { Button } from "./Button";
import { ModalCard } from "./ModalCard";

export interface ConfirmDialogProps {
  visible: boolean;
  title: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Action destructrice ou irréversible : bouton rouge. */
  destructive?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/** Confirmation explicite des actions critiques (exigence d'ergonomie du rapport). */
export const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  visible, title, message, confirmLabel = "Confirmer", cancelLabel = "Annuler",
  destructive = false, loading = false, onConfirm, onCancel,
}) => {
  const color = destructive ? COLORS.error : COLORS.primary;
  return (
    <ModalCard visible={visible} onRequestClose={onCancel} dismissable={!loading}>
      <View style={[styles.iconWrap, { backgroundColor: withAlpha(color, "1A") }]}>
        <Ionicons name={destructive ? "warning-outline" : "help-circle-outline"} size={28} color={color} />
      </View>
      <Text style={styles.title} accessibilityRole="header">{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
      <View style={styles.actions}>
        <Button title={cancelLabel} variant="secondary" onPress={onCancel} disabled={loading} style={styles.action} />
        <Button title={confirmLabel} variant={destructive ? "danger" : "primary"} onPress={onConfirm} loading={loading} style={styles.action} />
      </View>
    </ModalCard>
  );
};

const styles = StyleSheet.create({
  iconWrap: { width: 56, height: 56, borderRadius: 28, alignItems: "center", justifyContent: "center", alignSelf: "center", marginBottom: SPACING.md },
  title: { ...TYPOGRAPHY.subtitle, color: COLORS.text, textAlign: "center" },
  message: { ...TYPOGRAPHY.body, color: COLORS.textSecondary, textAlign: "center", marginTop: SPACING.sm },
  actions: { flexDirection: "row", gap: SPACING.sm, marginTop: SPACING.lg },
  action: { flex: 1 },
});
