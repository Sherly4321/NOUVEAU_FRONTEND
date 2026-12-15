import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Screen, ScreenHeader, StatusBadge } from "../../components/ui";
import { COLORS, PALETTE, SPACING, TYPOGRAPHY } from "../../theme/tokens";
import { SECTIONS, contractState, getFeature, missingRoutes } from "../../navigation/featureRegistry";
import { FEATURE_SCREENS } from "../../navigation/screenRegistry";
import { ROUTES } from "../../api/contract";
import { useSession } from "../../session/SessionContext";
import type { AppStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<AppStackParamList, "Feature">;

/**
 * Point d'entrée de chaque fonction (fiche 1 : « accueil des écrans à compléter »).
 * - Si l'écran réel est enregistré dans screenRegistry → il est affiché.
 * - Sinon → « fiche » de la fonction : statut du contrat, routes attendues, responsable.
 *   Aucun texte d'excuse, aucune donnée inventée, aucun appel à une route non publiée.
 */
export default function FeatureScreen({ route }: Props) {
  return <FeatureView featureKey={route.params.key} variant="stack" />;
}

/** Même contenu, utilisable directement comme écran de premier niveau (variant="tab"). */
export function FeatureView({ featureKey, variant }: { featureKey: string; variant: "stack" | "tab" }) {
  const feature = getFeature(featureKey);
  const { isReadOnly } = useSession();
  const Real = FEATURE_SCREENS[feature.key];
  if (Real) return <Real feature={feature} />;

  const state = contractState(feature);
  const missing = missingRoutes(feature);
  const sectionLabel = SECTIONS.find((s) => s.key === feature.section)?.label ?? "Transverse";

  return (
    <Screen
      header={
        <ScreenHeader
          variant={variant}
          eyebrow={`${sectionLabel} · ${feature.lot}`}
          title={feature.label}
          subtitle={feature.description}
          color={feature.color}
          badge={
            <>
              <StatusBadge status={state === "publiee" ? "publiee" : "en_attente_contrat"} label={state === "partielle" ? "Contrat partiel" : undefined} size="md" />
              {feature.write ? <StatusBadge status={isReadOnly ? "lecture_seule" : "ecriture"} size="md" /> : null}
            </>
          }
        />
      }
    >
      <View style={styles.facts}>
        <Fact label="Responsable de l'écran" value={feature.owner} />
        <Fact label="Besoins couverts" value={feature.besoins.join(" · ")} />
        <Fact label="Lot" value={feature.lot} />
      </View>

      <Text style={styles.section}>Routes du contrat</Text>
      {feature.routes.map((k) => {
        const pending = missing.includes(`${ROUTES[k].method} ${ROUTES[k].path}`);
        return (
          <View key={k} style={styles.routeRow}>
            <Text style={styles.method}>{ROUTES[k].method}</Text>
            <View style={styles.pathCol}>
              <Text style={styles.path}>{ROUTES[k].path}</Text>
              <StatusBadge status={pending ? "en_attente_contrat" : "publiee"} />
            </View>
          </View>
        );
      })}

      <Text style={styles.note}>
        {missing.length > 0
          ? "Les routes « En attente de contrat » ne sont pas encore servies par le backend commun. La fonction est signalée au chef de groupe ; son écran sera branché dès leur publication."
          : "Toutes les routes sont publiées : l'écran de cette fonction peut être branché."}
      </Text>
    </Screen>
  );
}

const Fact: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.fact}>
    <Text style={styles.factLabel}>{label}</Text>
    <Text style={styles.factValue}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  facts: { flexDirection: "row", flexWrap: "wrap", borderTopWidth: 2, borderTopColor: PALETTE.ink, backgroundColor: COLORS.background },
  fact: { flexGrow: 1, minWidth: 180, padding: SPACING.md, borderRightWidth: 1, borderRightColor: COLORS.border, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  factLabel: { ...TYPOGRAPHY.label, color: COLORS.textSecondary },
  factValue: { ...TYPOGRAPHY.subtitle, color: COLORS.text, marginTop: SPACING.xs },
  section: { ...TYPOGRAPHY.eyebrow, color: COLORS.textSecondary, marginTop: SPACING.xl, paddingBottom: SPACING.sm, borderBottomWidth: 2, borderBottomColor: PALETTE.ink },
  routeRow: { flexDirection: "row", alignItems: "flex-start", gap: SPACING.md, paddingVertical: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  method: { ...TYPOGRAPHY.label, color: PALETTE.gold, width: 48, marginTop: 4 },
  pathCol: { flex: 1, flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: SPACING.sm },
  path: { ...TYPOGRAPHY.body, color: COLORS.text, flexShrink: 1 },
  note: { ...TYPOGRAPHY.quote, fontSize: 16, lineHeight: 23, color: COLORS.textSecondary, marginTop: SPACING.lg },
});
