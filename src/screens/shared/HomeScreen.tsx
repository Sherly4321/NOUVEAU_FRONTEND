import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LedgerRow, Screen, ScreenHeader, StatusBadge } from "../../components/ui";
import { COLORS, PALETTE, SPACING, TYPOGRAPHY } from "../../theme/tokens";
import { useResponsive } from "../../theme/useResponsive";
import { contractState, getFeature } from "../../navigation/featureRegistry";
import { ROLE_LABELS, useSession } from "../../session/SessionContext";
import type { AppStackParamList } from "../../navigation/types";

/** Entrées du relevé (fiche 1 : sessions, renflouement, bilans, historique, profil). */
const ENTRIES = {
  admin: ["sessions", "epargne", "renflouement", "bilans", "historique", "membres"],
  dashboard: ["bilans", "sessions", "renflouement", "historique", "membres", "prets"],
  membre: ["monEpargne", "mesDettes", "monHistorique", "maSession"],
} as const;

const today = () =>
  new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());

/**
 * Accueil façon « relevé de compte » : en-tête du titulaire (nom, qualité, droits), puis les
 * entrées en lignes de registre. Les chiffres viendront des écrans de Rosy / Lorenzo Alan.
 */
export default function HomeScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { user, espace, isReadOnly } = useSession();
  const { isTablet } = useResponsive();
  if (!user || !espace) return null;

  const title = espace === "membre" ? "Mon relevé" : "Synthèse";
  const owner = espace === "membre" ? "Lorenzo Alan" : "Rosy";

  return (
    <Screen header={<ScreenHeader variant="tab" eyebrow={today()} title={title} />}>
      <View style={[styles.statement, isTablet && styles.statementWide]}>
        <View style={styles.cell}>
          <Text style={styles.cellLabel}>Titulaire</Text>
          <Text style={styles.cellValue}>{user.displayName}</Text>
        </View>
        <View style={[styles.cell, isTablet && styles.cellBorder]}>
          <Text style={styles.cellLabel}>Qualité</Text>
          <Text style={styles.cellValue}>{ROLE_LABELS[user.role]}</Text>
        </View>
        <View style={[styles.cell, isTablet && styles.cellBorder]}>
          <Text style={styles.cellLabel}>Droits</Text>
          <View style={{ marginTop: SPACING.sm }}>
            <StatusBadge
              status={espace === "membre" ? "info" : isReadOnly ? "lecture_seule" : "ecriture"}
              label={espace === "membre" ? "Espace personnel" : undefined}
              size="md"
            />
          </View>
        </View>
      </View>

      <Text style={styles.note}>
        Les soldes et indicateurs de ce relevé seront publiés par l'écran de {owner}, à partir des seules données du serveur.
      </Text>

      <Text style={styles.section}>Entrées du registre</Text>
      {ENTRIES[espace].map((key, i) => {
        const f = getFeature(key);
        const pending = contractState(f) !== "publiee";
        return (
          <LedgerRow
            key={key}
            index={String(i + 1).padStart(2, "0")}
            title={f.label}
            description={f.description}
            meta={pending ? <StatusBadge status="en_attente_contrat" /> : undefined}
            onPress={() => navigation.navigate("Feature", { key })}
          />
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  statement: { borderTopWidth: 2, borderTopColor: PALETTE.ink, borderBottomWidth: 1, borderBottomColor: COLORS.border, backgroundColor: COLORS.background },
  statementWide: { flexDirection: "row" },
  cell: { flex: 1, padding: SPACING.md, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: COLORS.border },
  cellBorder: { borderLeftWidth: 1, borderLeftColor: COLORS.border, borderBottomWidth: 0 },
  cellLabel: { ...TYPOGRAPHY.label, color: COLORS.textSecondary },
  cellValue: { ...TYPOGRAPHY.subtitle, color: COLORS.text, marginTop: SPACING.xs },
  note: { ...TYPOGRAPHY.quote, fontSize: 16, lineHeight: 23, color: COLORS.textSecondary, marginTop: SPACING.lg },
  section: { ...TYPOGRAPHY.eyebrow, color: COLORS.textSecondary, marginTop: SPACING.xl, paddingBottom: SPACING.sm, borderBottomWidth: 2, borderBottomColor: PALETTE.ink },
});
