import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { COLORS, PALETTE, SPACING, TOUCH_MIN, TYPOGRAPHY } from "../../theme/tokens";

export interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
  /** Surtitre en capitales (ex. « Caisses & engagements · L10 »). */
  eyebrow?: string;
  /** stack : écran empilé, lien « ← Retour » · tab : écran de premier niveau. */
  variant?: "stack" | "tab";
  /** Couleur du filet sous le titre (couleur de section) ; or par défaut. */
  color?: string;
  /** Conservé pour compatibilité ; l'en-tête éditorial n'affiche pas d'icône. */
  icon?: keyof typeof Ionicons.glyphMap;
  badge?: React.ReactNode;
  right?: React.ReactNode;
}

/** En-tête éditorial : surtitre en capitales, grand titre serif, filet coloré, chapeau. */
export const ScreenHeader: React.FC<ScreenHeaderProps> = ({ title, subtitle, eyebrow, variant = "stack", color = PALETTE.gold, badge, right }) => {
  const navigation = useNavigation();
  const canGoBack = variant === "stack" && navigation.canGoBack();
  return (
    <View style={styles.wrap}>
      {canGoBack ? (
        <Pressable onPress={() => navigation.goBack()} accessibilityRole="link" accessibilityLabel="Retour" style={styles.back}>
          <Text style={styles.backText}>←  Retour</Text>
        </Pressable>
      ) : null}
      <View style={styles.row}>
        <View style={styles.texts}>
          {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
          <Text style={styles.title} accessibilityRole="header">{title}</Text>
        </View>
        {right}
      </View>
      <View style={[styles.rule, { backgroundColor: color }]} />
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      {badge ? <View style={styles.badge}>{badge}</View> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { marginBottom: SPACING.lg },
  back: { minHeight: TOUCH_MIN, justifyContent: "center", alignSelf: "flex-start", marginBottom: SPACING.xs },
  backText: { ...TYPOGRAPHY.label, color: COLORS.textSecondary },
  row: { flexDirection: "row", alignItems: "flex-end", gap: SPACING.md },
  texts: { flex: 1 },
  eyebrow: { ...TYPOGRAPHY.eyebrow, color: COLORS.textSecondary, marginBottom: SPACING.sm },
  title: { ...TYPOGRAPHY.display, color: COLORS.text },
  rule: { width: 56, height: 2, marginTop: SPACING.md },
  subtitle: { ...TYPOGRAPHY.body, color: COLORS.textSecondary, marginTop: SPACING.md, maxWidth: 620 },
  badge: { marginTop: SPACING.md, flexDirection: "row", flexWrap: "wrap", gap: SPACING.sm },
});
