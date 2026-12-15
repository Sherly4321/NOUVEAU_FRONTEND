import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS, PALETTE, RADIUS, SPACING, TYPOGRAPHY } from "../../theme/tokens";

export type BadgeStatus =
  | "publiee" | "en_attente_contrat" | "lecture_seule" | "ecriture"
  | "succes" | "refus" | "en_attente" | "info";

const CONFIG: Record<BadgeStatus, { label: string; color: string; mark: string }> = {
  publiee: { label: "Disponible", color: COLORS.success, mark: "●" },
  en_attente_contrat: { label: "En attente de contrat", color: PALETTE.ochre, mark: "○" },
  lecture_seule: { label: "Lecture seule", color: PALETTE.slate, mark: "◇" },
  ecriture: { label: "Écriture", color: COLORS.success, mark: "◆" },
  succes: { label: "Validé", color: COLORS.success, mark: "●" },
  refus: { label: "Refusé", color: COLORS.error, mark: "✕" },
  en_attente: { label: "En attente", color: PALETTE.ochre, mark: "○" },
  info: { label: "Information", color: COLORS.info, mark: "·" },
};

export interface StatusBadgeProps {
  status: BadgeStatus;
  label?: string;
  size?: "sm" | "md";
  /** Sur fond sombre (rail, panneau émeraude). */
  inverse?: boolean;
}

/** Étiquette carrée en contour, capitales espacées — façon tampon de registre. */
export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, label, size = "sm", inverse = false }) => {
  const c = CONFIG[status];
  const color = inverse ? PALETTE.goldSoft : c.color;
  return (
    <View style={[styles.tag, size === "md" && styles.md, { borderColor: color }]} accessibilityLabel={label ?? c.label}>
      <Text style={[styles.text, { color }]}>{c.mark}  {label ?? c.label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  tag: { alignSelf: "flex-start", borderWidth: 1, borderRadius: RADIUS.none, paddingHorizontal: SPACING.sm, paddingVertical: 3 },
  md: { paddingHorizontal: SPACING.sm + 2, paddingVertical: 5 },
  text: { ...TYPOGRAPHY.label, fontSize: 10, letterSpacing: 1.4 },
});
