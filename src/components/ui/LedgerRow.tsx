import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS, PALETTE, SPACING, TOUCH_MIN, TYPOGRAPHY } from "../../theme/tokens";

export interface LedgerRowProps {
  /** Numéro d'ordre affiché en serif (« 01 »). */
  index?: string;
  title: string;
  description?: string;
  /** Valeur alignée à droite (montant, statut…). */
  value?: React.ReactNode;
  /** Mention placée sous la description (statut…), sans réduire la largeur du titre. */
  meta?: React.ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
}

/** Ligne de registre : numéro serif, intitulé, description, valeur à droite, filet bas. */
export const LedgerRow: React.FC<LedgerRowProps> = ({ index, title, description, value, meta, onPress, accessibilityLabel }) => {
  const content = (pressed = false) => (
    <View style={[styles.row, pressed && styles.pressed]}>
      {index ? <Text style={styles.index}>{index}</Text> : null}
      <View style={styles.texts}>
        <Text style={styles.title}>{title}</Text>
        {description ? <Text style={styles.description}>{description}</Text> : null}
        {meta ? <View style={styles.meta}>{meta}</View> : null}
      </View>
      {value ? <View style={styles.value}>{value}</View> : null}
      {onPress ? <Text style={styles.arrow}>→</Text> : null}
    </View>
  );
  if (!onPress) return content();
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={accessibilityLabel ?? title}>
      {({ pressed }) => content(pressed)}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row", alignItems: "center", gap: SPACING.md, minHeight: TOUCH_MIN + 20,
    paddingVertical: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  pressed: { backgroundColor: PALETTE.paperDeep },
  index: { ...TYPOGRAPHY.index, color: PALETTE.gold, width: 40 },
  texts: { flex: 1 },
  title: { ...TYPOGRAPHY.subtitle, fontSize: 19, color: COLORS.text },
  description: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary, marginTop: 2 },
  value: { alignItems: "flex-end" },
  meta: { marginTop: SPACING.sm },
  arrow: { ...TYPOGRAPHY.subtitle, color: COLORS.textLight },
});
