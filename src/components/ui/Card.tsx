import React from "react";
import { StyleProp, StyleSheet, TouchableOpacity, View, ViewStyle } from "react-native";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../../theme/tokens";

export interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  /** Liseré coloré à gauche (couleur de module ou d'état). */
  accentColor?: string;
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

/** Surface commune. Cliquable si `onPress` est fourni. */
export const Card: React.FC<CardProps> = ({ children, onPress, accentColor, padded = true, style, accessibilityLabel }) => {
  const content = [
    styles.card,
    padded && styles.padded,
    accentColor ? { borderLeftWidth: 4, borderLeftColor: accentColor } : null,
    style,
  ];
  if (onPress) {
    return (
      <TouchableOpacity style={content} onPress={onPress} activeOpacity={0.85} accessibilityRole="button" accessibilityLabel={accessibilityLabel}>
        {children}
      </TouchableOpacity>
    );
  }
  return <View style={content}>{children}</View>;
};

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.background, borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.border, ...SHADOWS.card },
  padded: { padding: SPACING.md },
});
