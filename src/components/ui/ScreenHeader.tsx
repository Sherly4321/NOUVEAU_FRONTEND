import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, SPACING, TOUCH_MIN, TYPOGRAPHY } from "../../theme/tokens";

export interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  /** stack : écran empilé, bouton retour · tab : onglet, sans retour. */
  variant?: "stack" | "tab";
  /** Couleur d'identité du module (barre du haut). */
  color?: string;
  icon?: keyof typeof Ionicons.glyphMap;
  badge?: React.ReactNode;
  right?: React.ReactNode;
}

/** En-tête commun de tous les écrans. */
export const ScreenHeader: React.FC<ScreenHeaderProps> = ({ title, subtitle, variant = "stack", color = COLORS.primary, icon, badge, right }) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const canGoBack = variant === "stack" && navigation.canGoBack();
  return (
    <View style={[styles.wrap, { backgroundColor: color, paddingTop: insets.top + SPACING.sm }]}>
      <View style={styles.row}>
        {canGoBack ? (
          <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()} accessibilityRole="button" accessibilityLabel="Retour">
            <Ionicons name="arrow-back" size={24} color={COLORS.textInverse} />
          </TouchableOpacity>
        ) : null}
        {icon ? <Ionicons name={icon} size={24} color={COLORS.textInverse} style={styles.icon} /> : null}
        <View style={styles.texts}>
          <Text style={styles.title} accessibilityRole="header" numberOfLines={1}>{title}</Text>
          {subtitle ? <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text> : null}
        </View>
        {right}
      </View>
      {badge ? <View style={styles.badge}>{badge}</View> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: SPACING.md, paddingBottom: SPACING.md },
  row: { flexDirection: "row", alignItems: "center", minHeight: TOUCH_MIN },
  back: { width: TOUCH_MIN, height: TOUCH_MIN, alignItems: "center", justifyContent: "center", marginLeft: -SPACING.sm },
  icon: { marginRight: SPACING.sm },
  texts: { flex: 1 },
  title: { ...TYPOGRAPHY.title, color: COLORS.textInverse },
  subtitle: { ...TYPOGRAPHY.caption, color: COLORS.textInverse, opacity: 0.85 },
  badge: { marginTop: SPACING.sm },
});
