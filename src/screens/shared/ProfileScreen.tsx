import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button, Card, ConfirmDialog, Screen, ScreenHeader, StatusBadge } from "../../components/ui";
import { COLORS, SPACING, TYPOGRAPHY } from "../../theme/tokens";
import { contractState, getFeature } from "../../navigation/featureRegistry";
import { ROUTES } from "../../api/contract";
import { ROLE_LABELS, useSession } from "../../session/SessionContext";

/**
 * Profil : identité et déconnexion (fondation Ryan).
 * La modification de l'adresse, du mot de passe et du code PIN est l'écran de Lorenzo Alan (L15).
 */
export default function ProfileScreen() {
  const { user, deconnecter } = useSession();
  const [confirm, setConfirm] = useState(false);
  if (!user) return null;
  const profil = getFeature("profil");

  return (
    <Screen header={<ScreenHeader variant="tab" title="Profil" subtitle={ROLE_LABELS[user.role]} />}>
      <Card>
        <Text style={styles.name}>{user.displayName}</Text>
        <Text style={styles.p}>{user.login}</Text>
      </Card>

      <Text style={styles.section}>Modifier mon profil</Text>
      <Card>
        {profil.routes.map((k) => (
          <View key={k} style={styles.row}>
            <Text style={styles.route}>{ROUTES[k].method} {ROUTES[k].path}</Text>
            <StatusBadge status={ROUTES[k].status === "N" ? "en_attente_contrat" : "publiee"} />
          </View>
        ))}
        <Text style={styles.p}>
          Écran de Lorenzo Alan (L15) · {contractState(profil) === "publiee" ? "routes disponibles" : "certaines routes attendent leur publication"}.
        </Text>
      </Card>

      <Button title="Se déconnecter" variant="danger" icon="log-out-outline" onPress={() => setConfirm(true)} style={styles.logout} fullWidth />

      <ConfirmDialog
        visible={confirm}
        title="Se déconnecter ?"
        message="Vous devrez saisir à nouveau vos identifiants."
        confirmLabel="Se déconnecter"
        destructive
        onCancel={() => setConfirm(false)}
        onConfirm={() => { setConfirm(false); deconnecter(); }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  name: { ...TYPOGRAPHY.subtitle, color: COLORS.text },
  p: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary, marginTop: SPACING.xs },
  section: { ...TYPOGRAPHY.label, color: COLORS.textSecondary, textTransform: "uppercase", marginTop: SPACING.lg, marginBottom: SPACING.sm },
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: SPACING.sm, paddingVertical: SPACING.xs },
  route: { ...TYPOGRAPHY.caption, color: COLORS.text, flex: 1 },
  logout: { marginTop: SPACING.xl },
});
