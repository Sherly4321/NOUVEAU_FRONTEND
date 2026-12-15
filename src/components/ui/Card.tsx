import React from "react";
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from "react-native";
import { COLORS, PALETTE, RADIUS, SPACING } from "../../theme/tokens";

export interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  /** Filet de couleur en tête du feuillet (couleur de section ou d'état). */
  accentColor?: string;
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/** « Feuillet » : surface crème à filet fin, angles vifs, sans ombre. Filet coloré en haut si `accentColor`. */
export const Card: React.FC<CardProps> = ({ children, onPress, accentColor, padded = true, style, accessibilityLabel }) => {
  const base = [styles.sheet, padded && styles.padded, accentColor ? { borderTopWidth: 3, borderTopColor: accentColor } : null, style];
  if (onPress) {
    return (
      <Pressable
        style={({ pressed }) => [...base, pressed && styles.pressed]}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={base}>{children}</View>;
};

const styles = StyleSheet.create({
  sheet: { backgroundColor: COLORS.background, borderRadius: RADIUS.sm, borderWidth: 1, borderColor: COLORS.border },
  padded: { padding: SPACING.lg },
  pressed: { backgroundColor: PALETTE.paperDeep },
});
