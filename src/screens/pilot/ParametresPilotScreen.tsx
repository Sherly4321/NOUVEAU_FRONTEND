import React from "react";
import { RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { AsyncContent, Button, ScreenHeader, StatusBadge } from "../../components/ui";
import { COLORS, PALETTE, SPACING, TYPOGRAPHY } from "../../theme/tokens";
import { useResponsive } from "../../theme/useResponsive";
import { callRoute } from "../../api/client";
import { useSession } from "../../session/SessionContext";
import type { Feature } from "../../navigation/featureRegistry";
import { formatFcfa, formatInt, formatRate } from "../../utils/format";

/**
 * ÉCRAN PILOTE (fiche 1, tâche 7) — Paramètres globaux, en lecture seule.
 * Route : GET /api/parametres (contrat §6.11, rôle Tous, statut P).
 * Démontre la chaîne complète des composants communs : en-tête, chargement, erreur unique
 * avec « Réessayer », état vide, succès, actualisation.
 * La modification (PUT /api/parametres, SG) sera ajoutée par Rosy (L13).
 */
type Parametres = Record<string, unknown>;

const GROUPS: { title: string; fields: { key: string; label: string; format: (v: unknown) => string }[] }[] = [
  {
    title: "Cotisations",
    fields: [
      { key: "montantInscription", label: "Inscription", format: formatFcfa },
      { key: "montantSolidarite", label: "Solidarité", format: formatFcfa },
      { key: "mensualiteRenflouement", label: "Mensualité de renflouement", format: formatFcfa },
      { key: "nbMoisRenflouement", label: "Mois de renflouement", format: (v) => formatInt(v) },
    ],
  },
  {
    title: "Emprunts",
    fields: [
      { key: "tauxInteretEmprunts", label: "Retenue sur emprunt", format: formatRate },
      { key: "facteurEmprunt", label: "Plafond (× épargne)", format: (v) => formatInt(v) },
      { key: "dureeMaximaleEmprunt", label: "Durée maximale", format: (v) => formatInt(v, "mois") },
      { key: "montantPenaliteRetard", label: "Pénalité de retard", format: formatFcfa },
    ],
  },
  {
    title: "Caisses",
    fields: [
      { key: "caisseInscriptions", label: "Caisse Inscription", format: formatFcfa },
      { key: "caisseSolidarites", label: "Caisse Solidarité", format: formatFcfa },
      { key: "caisseEpargnes", label: "Caisse Épargne", format: formatFcfa },
    ],
  },
];

export default function ParametresPilotScreen({ feature }: { feature: Feature }) {
  const { isReadOnly, espace } = useSession();
  const { pagePadding, contentMaxWidth } = useResponsive();
  const query = useQuery({ queryKey: ["parametres"], queryFn: () => callRoute<Parametres>("parametres") });
  const data = query.data;
  const hasAny = !!data && GROUPS.some((g) => g.fields.some((f) => f.key in data));

  return (
    <ScrollView
      style={styles.root}
      contentContainerStyle={[styles.content, { padding: pagePadding, maxWidth: contentMaxWidth }]}
      refreshControl={<RefreshControl refreshing={query.isRefetching} onRefresh={() => query.refetch()} tintColor={PALETTE.gold} />}
    >
      <ScreenHeader
        eyebrow={`Paramétrage · ${feature.lot} · écran pilote`}
        title={feature.label}
        subtitle="Valeurs en vigueur, lues sur le serveur. Toute modification relève de la Secrétaire Générale."
        color={feature.color}
        badge={espace !== "membre" ? <StatusBadge status={isReadOnly ? "lecture_seule" : "ecriture"} size="md" /> : undefined}
      />

      <AsyncContent
        isLoading={query.isLoading}
        error={query.error}
        onRetry={() => query.refetch()}
        isEmpty={!!data && !hasAny}
        emptyTitle="Aucun paramètre enregistré"
        emptyMessage="Le serveur n'a renvoyé aucune valeur."
        loadingLabel="Lecture des paramètres"
      >
        {GROUPS.map((g) => {
          const rows = g.fields.filter((f) => data && f.key in data);
          if (rows.length === 0) return null;
          return (
            <View key={g.title} style={styles.group}>
              <Text style={styles.groupTitle}>{g.title}</Text>
              {rows.map((f) => (
                <View key={f.key} style={styles.row}>
                  <Text style={styles.label}>{f.label}</Text>
                  <View style={styles.leader} />
                  <Text style={styles.value}>{f.format(data?.[f.key])}</Text>
                </View>
              ))}
            </View>
          );
        })}
        <View style={styles.footer}>
          <Text style={styles.note}>Source : GET /api/parametres</Text>
          <Button title="Actualiser" variant="ghost" size="sm" onPress={() => query.refetch()} />
        </View>
      </AsyncContent>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.surface },
  content: { width: "100%", paddingBottom: SPACING.xxl },
  group: { marginBottom: SPACING.xl },
  groupTitle: { ...TYPOGRAPHY.eyebrow, color: COLORS.text, paddingBottom: SPACING.sm, borderBottomWidth: 2, borderBottomColor: PALETTE.ink },
  row: { flexDirection: "row", alignItems: "flex-end", gap: SPACING.sm, paddingVertical: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  label: { ...TYPOGRAPHY.body, color: COLORS.textSecondary },
  /** Points de conduite, comme dans un livre de comptes. */
  leader: { flex: 1, borderBottomWidth: 1, borderStyle: "dotted", borderBottomColor: COLORS.borderStrong, marginBottom: 6 },
  value: { ...TYPOGRAPHY.figure, color: COLORS.text },
  footer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  note: { ...TYPOGRAPHY.caption, color: COLORS.textLight },
});
