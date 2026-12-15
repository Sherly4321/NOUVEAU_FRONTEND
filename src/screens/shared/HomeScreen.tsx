import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Card, Screen, ScreenHeader, StatusBadge } from "../../components/ui";
import { COLORS, SPACING, TOUCH_MIN, TYPOGRAPHY, withAlpha } from "../../theme/tokens";
import { contractState, getFeature } from "../../navigation/featureRegistry";
import { ROLE_LABELS, useSession } from "../../session/SessionContext";
import type { AppStackParamList } from "../../navigation/types";

/** Accès rapides demandés par la fiche 1 : sessions, renflouement, bilans, historique, profil. */
const SHORTCUTS = {
  admin: ["sessions", "renflouement", "bilans", "historique", "membres", "epargne"],
  dashboard: ["bilans", "sessions", "renflouement", "historique", "membres", "prets"],
  membre: ["monEpargne", "mesDettes", "monHistorique", "maSession"],
} as const;

/** Accueil de chaque espace. Le contenu du tableau de bord (chiffres) sera fourni par Rosy / Lorenzo Alan. */
export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { user, espace, isReadOnly } = useSession();
  if (!user || !espace) return null;

  const title = espace === "admin" ? "Espace d'administration" : espace === "dashboard" ? "Tableau de bord" : "Mon espace";
  const owner = espace === "membre" ? "Lorenzo Alan" : "Rosy";

  return (
    <Screen
      header={
        <ScreenHeader
          variant="tab"
          title={title}
          subtitle={`${user.displayName} · ${ROLE_LABELS[user.role]}`}
          badge={espace !== "membre" ? <StatusBadge status={isReadOnly ? "lecture_seule" : "ecriture"} size="md" /> : undefined}
        />
      }
    >
      <Card accentColor={COLORS.primary}>
        <Text style={styles.h}>Synthèse</Text>
        <Text style={styles.p}>
          Les indicateurs de cet accueil seront fournis par l'écran de {owner}, à partir des données du serveur uniquement.
        </Text>
      </Card>

      <Text style={styles.section}>Accès rapides</Text>
      {SHORTCUTS[espace].map((key) => {
        const f = getFeature(key);
        const pending = contractState(f) !== "publiee";
        return (
          <TouchableOpacity key={key} style={styles.row} onPress={() => navigation.navigate("Feature", { key })} accessibilityRole="button" accessibilityLabel={f.label}>
            <View style={[styles.icon, { backgroundColor: withAlpha(f.color, "1A") }]}>
              <Ionicons name={f.icon} size={20} color={f.color} />
            </View>
            <View style={styles.flex}>
              <Text style={styles.rowLabel}>{f.label}</Text>
              <Text style={styles.p}>{f.description}</Text>
            </View>
            {pending ? <StatusBadge status="en_attente_contrat" /> : null}
            <Ionicons name="chevron-forward" size={18} color={COLORS.textLight} />
          </TouchableOpacity>
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  h: { ...TYPOGRAPHY.bodyStrong, color: COLORS.text },
  p: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary, marginTop: 2 },
  section: { ...TYPOGRAPHY.label, color: COLORS.textSecondary, textTransform: "uppercase", marginTop: SPACING.lg, marginBottom: SPACING.sm },
  row: {
    flexDirection: "row", alignItems: "center", gap: SPACING.sm, minHeight: TOUCH_MIN + 16, paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm, backgroundColor: COLORS.background, borderRadius: 12, borderWidth: 1, borderColor: COLORS.border, marginBottom: SPACING.sm,
  },
  icon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  rowLabel: { ...TYPOGRAPHY.bodyStrong, color: COLORS.text },
});
