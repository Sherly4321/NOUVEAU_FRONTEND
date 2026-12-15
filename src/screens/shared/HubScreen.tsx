import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Card, Screen, ScreenHeader, StatusBadge } from "../../components/ui";
import { COLORS, SPACING, TYPOGRAPHY, withAlpha } from "../../theme/tokens";
import { useResponsive } from "../../theme/useResponsive";
import { contractState, featuresFor } from "../../navigation/featureRegistry";
import { useSession } from "../../session/SessionContext";
import type { AppStackParamList } from "../../navigation/types";

/** Grille de toutes les fonctions accessibles à l'espace courant. */
export default function HubScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { espace, isReadOnly } = useSession();
  const { gridColumns } = useResponsive();
  if (!espace) return null;
  const features = featuresFor(espace);

  return (
    <Screen
      header={
        <ScreenHeader
          variant="tab"
          title={isReadOnly ? "Consultation" : "Gestion"}
          subtitle={`${features.length} fonctions`}
          badge={<StatusBadge status={isReadOnly ? "lecture_seule" : "ecriture"} size="md" />}
        />
      }
    >
      <View style={styles.grid}>
        {features.map((f) => {
          const state = contractState(f);
          return (
            <View key={f.key} style={{ width: `${100 / gridColumns}%`, padding: SPACING.xs }}>
              <Card onPress={() => navigation.navigate("Feature", { key: f.key })} accessibilityLabel={f.label} style={styles.tile}>
                <View style={[styles.iconBox, { backgroundColor: withAlpha(f.color, "1A") }]}>
                  <Ionicons name={f.icon} size={24} color={f.color} />
                </View>
                <Text style={styles.label} numberOfLines={1}>{f.label}</Text>
                <Text style={styles.desc} numberOfLines={2}>{f.description}</Text>
                {state !== "publiee" ? <StatusBadge status="en_attente_contrat" label={state === "partielle" ? "Contrat partiel" : undefined} /> : null}
              </Card>
            </View>
          );
        })}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", marginHorizontal: -SPACING.xs },
  tile: { minHeight: 150, gap: SPACING.xs },
  iconBox: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  label: { ...TYPOGRAPHY.bodyStrong, color: COLORS.text },
  desc: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary },
});
