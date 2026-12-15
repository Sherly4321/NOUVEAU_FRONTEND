import React from "react";
import { RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { AsyncContent, Card, ScreenHeader, StatusBadge } from "../../components/ui";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme/tokens";
import { useResponsive } from "../../theme/useResponsive";
import { callRoute } from "../../api/client";
import { useSession } from "../../session/SessionContext";
import type { Feature } from "../../navigation/featureRegistry";
import { formatFcfa, formatInt, formatRate } from "../../utils/format";

/**
 * ÉCRAN PILOTE (fiche 1, tâche 7) — Paramètres globaux, en lecture seule.
 * Route : GET /api/parametres (contrat §6.11, rôle Tous, statut P).
 * Démontre la chaîne complète des composants communs : en-tête, chargement,
 * erreur unique avec « Réessayer », état vide, succès, actualisation.
 * La modification (PUT /api/parametres, SG) sera ajoutée par Rosy (L13).
 */
type Parametres = Record<string, unknown>;

const FIELDS: { key: string; label: string; format: (v: unknown) => string }[] = [
  { key: "montantInscription", label: "Montant d'inscription", format: formatFcfa },
  { key: "montantSolidarite", label: "Montant de solidarité", format: formatFcfa },
  { key: "tauxInteretEmprunts", label: "Taux de retenue sur emprunt", format: formatRate },
  { key: "montantPenaliteRetard", label: "Pénalité de retard", format: formatFcfa },
  { key: "facteurEmprunt", label: "Facteur d'emprunt (× épargne)", format: (v) => formatInt(v) },
  { key: "dureeMaximaleEmprunt", label: "Durée maximale d'emprunt", format: (v) => formatInt(v, "mois") },
  { key: "mensualiteRenflouement", label: "Mensualité de renflouement", format: formatFcfa },
  { key: "nbMoisRenflouement", label: "Nombre de mois de renflouement", format: (v) => formatInt(v) },
  { key: "caisseInscriptions", label: "Caisse Inscription", format: formatFcfa },
  { key: "caisseSolidarites", label: "Caisse Solidarité", format: formatFcfa },
  { key: "caisseEpargnes", label: "Caisse Épargne", format: formatFcfa },
];

export default function ParametresPilotScreen({ feature }: { feature: Feature }) {
  const { isReadOnly, espace } = useSession();
  const { pagePadding, contentMaxWidth } = useResponsive();
  const query = useQuery({ queryKey: ["parametres"], queryFn: () => callRoute<Parametres>("parametres") });

  const rows = FIELDS.filter((f) => query.data && f.key in query.data);

  return (
    <View style={styles.root}>
      <ScreenHeader
        title={feature.label}
        subtitle="Paramètres généraux de la mutuelle"
        icon={feature.icon}
        color={feature.color}
        badge={espace !== "membre" ? <StatusBadge status={isReadOnly ? "lecture_seule" : "ecriture"} size="md" /> : undefined}
      />
      <ScrollView
        contentContainerStyle={[styles.content, { padding: pagePadding, maxWidth: contentMaxWidth }]}
        refreshControl={<RefreshControl refreshing={query.isRefetching} onRefresh={() => query.refetch()} />}
      >
        <AsyncContent
          isLoading={query.isLoading}
          error={query.error}
          onRetry={() => query.refetch()}
          isEmpty={!!query.data && rows.length === 0}
          emptyTitle="Aucun paramètre"
          emptyMessage="Le serveur n'a renvoyé aucun paramètre."
          loadingLabel="Chargement des paramètres…"
        >
          <Card>
            {rows.map((f, i) => (
              <View key={f.key} style={[styles.row, i > 0 && styles.sep]}>
                <Text style={styles.label}>{f.label}</Text>
                <Text style={styles.value}>{f.format(query.data?.[f.key])}</Text>
              </View>
            ))}
          </Card>
          <Text style={styles.note}>Valeurs lues sur le serveur (GET /api/parametres). Tirez vers le bas pour actualiser.</Text>
        </AsyncContent>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.surface },
  content: { width: "100%", alignSelf: "center", paddingBottom: SPACING.xxl },
  row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: SPACING.sm + 2, gap: SPACING.md },
  sep: { borderTopWidth: 1, borderTopColor: COLORS.border },
  label: { ...TYPOGRAPHY.body, color: COLORS.textSecondary, flex: 1 },
  value: { ...TYPOGRAPHY.bodyStrong, color: COLORS.text },
  note: { ...TYPOGRAPHY.caption, color: COLORS.textLight, marginTop: SPACING.md },
});
