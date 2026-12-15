import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Card, Screen, ScreenHeader, StatusBadge } from "../../components/ui";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme/tokens";
import { contractState, getFeature, missingRoutes } from "../../navigation/featureRegistry";
import { FEATURE_SCREENS } from "../../navigation/screenRegistry";
import { ROUTES } from "../../api/contract";
import { useSession } from "../../session/SessionContext";
import type { AppStackParamList } from "../../navigation/types";

type Props = NativeStackScreenProps<AppStackParamList, "Feature">;

/**
 * Point d'entrée de chaque fonction (fiche 1 : « accueil des écrans à compléter »).
 * - Si l'écran réel est enregistré dans screenRegistry → il est affiché.
 * - Sinon → page d'accueil honnête : statut du contrat, routes attendues, responsable.
 *   Aucun texte d'excuse, aucune donnée inventée, aucun appel à une route non publiée.
 */
export default function FeatureScreen({ route }: Props) {
  return <FeatureView featureKey={route.params.key} variant="stack" />;
}

/** Même contenu, utilisable directement comme onglet (variant="tab"). */
export function FeatureView({ featureKey, variant }: { featureKey: string; variant: "stack" | "tab" }) {
  const feature = getFeature(featureKey);
  const { isReadOnly } = useSession();
  const Real = FEATURE_SCREENS[feature.key];
  if (Real) return <Real feature={feature} />;

  const state = contractState(feature);
  const missing = missingRoutes(feature);

  return (
    <Screen
      header={
        <ScreenHeader
          variant={variant}
          title={feature.label}
          subtitle={feature.description}
          icon={feature.icon}
          color={feature.color}
          badge={
            <View style={styles.badges}>
              <StatusBadge status={state === "publiee" ? "publiee" : "en_attente_contrat"} label={state === "partielle" ? "Contrat partiel" : undefined} size="md" />
              {feature.write ? <StatusBadge status={isReadOnly ? "lecture_seule" : "ecriture"} size="md" /> : null}
            </View>
          }
        />
      }
    >
      <Card accentColor={feature.color}>
        <Text style={styles.h}>Écran en construction dans le frontend A</Text>
        <Text style={styles.p}>
          Responsable : {feature.owner} · Lot {feature.lot} · {feature.besoins.join(", ")}
        </Text>
      </Card>

      <Text style={styles.section}>Routes du contrat utilisées</Text>
      <Card>
        {feature.routes.map((k) => (
          <View key={k} style={styles.routeRow}>
            <Text style={styles.route}>{ROUTES[k].method} {ROUTES[k].path}</Text>
            <StatusBadge status={missing.includes(`${ROUTES[k].method} ${ROUTES[k].path}`) ? "en_attente_contrat" : "publiee"} />
          </View>
        ))}
      </Card>

      {missing.length > 0 ? (
        <Text style={styles.note}>
          Les routes « En attente de contrat » ne sont pas encore servies par le backend canonique. Cette fonction est
          signalée au chef de groupe ; l'écran sera branché dès leur publication.
        </Text>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  badges: { flexDirection: "row", flexWrap: "wrap", gap: SPACING.sm },
  h: { ...TYPOGRAPHY.bodyStrong, color: COLORS.text },
  p: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary, marginTop: SPACING.xs },
  section: { ...TYPOGRAPHY.label, color: COLORS.textSecondary, textTransform: "uppercase", marginTop: SPACING.lg, marginBottom: SPACING.sm },
  routeRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: SPACING.sm, paddingVertical: SPACING.xs },
  route: { ...TYPOGRAPHY.caption, color: COLORS.text, flex: 1 },
  note: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary, marginTop: SPACING.md },
});
