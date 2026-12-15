import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { LedgerRow, Screen, ScreenHeader, StatusBadge } from "../../components/ui";
import { COLORS, SECTION_COLORS, SPACING, TYPOGRAPHY } from "../../theme/tokens";
import { useResponsive } from "../../theme/useResponsive";
import { SECTIONS, contractState, featuresFor } from "../../navigation/featureRegistry";
import { useSession } from "../../session/SessionContext";
import type { AppStackParamList } from "../../navigation/types";

/**
 * Registre des opérations : sommaire numéroté, organisé en sections comme la table des
 * matières d'un livre de comptes (et non une grille de tuiles).
 */
export default function HubScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { espace, isReadOnly } = useSession();
  const { columns } = useResponsive();
  if (!espace) return null;
  const features = featuresFor(espace);
  let counter = 0;

  return (
    <Screen
      header={
        <ScreenHeader
          variant="tab"
          eyebrow={isReadOnly ? "Consultation · lecture seule" : "Administration · écriture"}
          title={isReadOnly ? "Consultation" : "Registre des opérations"}
          subtitle={`${features.length} fonctions, classées par nature d'opération.`}
          badge={<StatusBadge status={isReadOnly ? "lecture_seule" : "ecriture"} size="md" />}
        />
      }
    >
      <View style={[styles.sections, columns > 1 && styles.twoCols]}>
        {SECTIONS.map((s) => {
          const items = features.filter((f) => f.section === s.key);
          if (items.length === 0) return null;
          return (
            <View key={s.key} style={[styles.section, columns > 1 && styles.half]}>
              <View style={[styles.sectionHead, { borderBottomColor: SECTION_COLORS[s.key] }]}>
                <Text style={styles.sectionTitle}>{s.label}</Text>
                <Text style={styles.sectionCount}>{items.length}</Text>
              </View>
              {items.map((f) => {
                counter += 1;
                const state = contractState(f);
                return (
                  <LedgerRow
                    key={f.key}
                    index={String(counter).padStart(2, "0")}
                    title={f.label}
                    description={`${f.description} · ${f.lot}`}
                    meta={state !== "publiee" ? <StatusBadge status="en_attente_contrat" label={state === "partielle" ? "Contrat partiel" : undefined} /> : undefined}
                    onPress={() => navigation.navigate("Feature", { key: f.key })}
                  />
                );
              })}
            </View>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  sections: { gap: SPACING.xl },
  twoCols: { flexDirection: "row", flexWrap: "wrap", columnGap: SPACING.xl },
  section: {},
  half: { width: "47%" },
  sectionHead: { flexDirection: "row", justifyContent: "space-between", alignItems: "baseline", borderBottomWidth: 2, paddingBottom: SPACING.sm },
  sectionTitle: { ...TYPOGRAPHY.eyebrow, color: COLORS.text },
  sectionCount: { ...TYPOGRAPHY.label, color: COLORS.textLight },
});
