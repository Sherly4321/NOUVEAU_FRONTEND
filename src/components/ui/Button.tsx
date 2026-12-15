import React from "react";
import { ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, View, ViewStyle } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, PALETTE, RADIUS, SPACING, TOUCH_MIN, TYPOGRAPHY } from "../../theme/tokens";

export type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: "md" | "sm";
  icon?: keyof typeof Ionicons.glyphMap;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

const PALETTES: Record<ButtonVariant, { bg: string; fg: string; border: string; bgPressed: string }> = {
  primary: { bg: PALETTE.ink, fg: PALETTE.paper, border: PALETTE.ink, bgPressed: PALETTE.emerald },
  secondary: { bg: "transparent", fg: PALETTE.ink, border: PALETTE.gold, bgPressed: PALETTE.paperDeep },
  danger: { bg: PALETTE.bordeaux, fg: PALETTE.paper, border: PALETTE.bordeaux, bgPressed: PALETTE.ink },
  ghost: { bg: "transparent", fg: PALETTE.emerald, border: "transparent", bgPressed: PALETTE.paperDeep },
};

/**
 * Bouton de l'identité A : rectangle à angles vifs, libellé en capitales espacées,
 * flèche « → » en fin de libellé pour l'action principale. `loading` empêche le double clic.
 */
export const Button: React.FC<ButtonProps> = ({
  title, onPress, variant = "primary", size = "md", icon, loading = false, disabled = false,
  fullWidth = false, style, accessibilityLabel,
}) => {
  const p = PALETTES[variant];
  const isDisabled = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        styles.base,
        size === "sm" && styles.sm,
        { backgroundColor: pressed ? p.bgPressed : p.bg, borderColor: p.border },
        variant === "ghost" && styles.ghost,
        fullWidth && styles.fullWidth,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={p.fg} />
      ) : (
        <View style={styles.content}>
          {icon ? <Ionicons name={icon} size={size === "sm" ? 14 : 16} color={p.fg} /> : null}
          <Text style={[styles.label, { color: p.fg }, variant === "ghost" && styles.ghostLabel]}>{title}</Text>
          {variant === "primary" && !icon ? <Text style={[styles.label, { color: COLORS.accent }]}>→</Text> : null}
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    minHeight: TOUCH_MIN + 6, paddingHorizontal: SPACING.lg, borderRadius: RADIUS.sm, borderWidth: 1,
    alignItems: "center", justifyContent: "center",
  },
  sm: { minHeight: TOUCH_MIN, paddingHorizontal: SPACING.md },
  ghost: { paddingHorizontal: 0, alignItems: "flex-start" },
  fullWidth: { alignSelf: "stretch" },
  disabled: { opacity: 0.45 },
  content: { flexDirection: "row", alignItems: "center", gap: SPACING.sm },
  label: { ...TYPOGRAPHY.label, fontSize: 12 },
  ghostLabel: { textDecorationLine: "underline", textDecorationColor: COLORS.accent },
});
