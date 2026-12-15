import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Button, ConfirmDialog, Screen, ScreenHeader, StatusBadge } from "../../components/ui";
import { COLORS, PALETTE, SPACING, TYPOGRAPHY } from "../../theme/tokens";
import { getFeature } from "../../navigation/featureRegistry";
import { ROUTES } from "../../api/contract";
import { ROLE_LABELS, useSession } from "../../session/SessionContext";

/**
 * Mon compte : identité et déconnexion (fondation Ryan).
 * La modification de l'adresse, du mot de passe et du code PIN est l'écran de Lorenzo Alan (L15).
 */
export default function ProfileScreen() {
  const { user, isReadOnly, deconnecter } = useSession();
  const [confirm, setConfirm] = useState(false);
  if (!user) return null;
  const profil = getFeature("profil");

  return (
    <Screen header={<ScreenHeader variant="tab" eyebrow="Mon compte" title={user.displayName} subtitle={user.login} />}>
      <View style={styles.card}>
        <View style={styles.cardRow}>
          <Text style={styles.cardLabel}>Qualité</Text>
          <Text style={styles.cardValue}>{ROLE_LABELS[user.role]}</Text>
        </View>
        <View style={[styles.cardRow, styles.sep]}>
          <Text style={styles.cardLabel}>Droits</Text>
          <StatusBadge status={user.role === "MB" ? "info" : isReadOnly ? "lecture_seule" : "ecriture"} label={user.role === "MB" ? "Espace personnel" : undefined} />
        </View>
      </View>

      <Text style={styles.section}>Sécurité et coordonnées</Text>
      {profil.routes.map((k) => (
        <View key={k} style={styles.routeRow}>
          <Text style={styles.method}>{ROUTES[k].method}</Text>
          <View style={styles.pathCol}>
            <Text style={styles.path}>{ROUTES[k].path}</Text>
            <StatusBadge status={ROUTES[k].status === "N" ? "en_attente_contrat" : "publiee"} />
          </View>
        </View>
      ))}
      <Text style={styles.note}>Modification de l'adresse, du mot de passe et du code PIN : écran de Lorenzo Alan (L15).</Text>

      <View style={styles.logout}>
        <Button title="Se déconnecter" variant="danger" onPress={() => setConfirm(true)} />
      </View>

      <ConfirmDialog
        visible={confirm}
        title="Fermer la session ?"
        message="Vous devrez saisir à nouveau vos identifiants pour accéder au registre."
        confirmLabel="Se déconnecter"
        destructive
        onCancel={() => setConfirm(false)}
        onConfirm={() => { setConfirm(false); deconnecter(); }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { borderTopWidth: 2, borderTopColor: PALETTE.ink, backgroundColor: COLORS.background, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  cardRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: SPACING.md, gap: SPACING.md },
  sep: { borderTopWidth: 1, borderTopColor: COLORS.border },
  cardLabel: { ...TYPOGRAPHY.label, color: COLORS.textSecondary },
  cardValue: { ...TYPOGRAPHY.subtitle, color: COLORS.text },
  section: { ...TYPOGRAPHY.eyebrow, color: COLORS.textSecondary, marginTop: SPACING.xl, paddingBottom: SPACING.sm, borderBottomWidth: 2, borderBottomColor: PALETTE.ink },
  routeRow: { flexDirection: "row", alignItems: "flex-start", gap: SPACING.md, paddingVertical: SPACING.md, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  method: { ...TYPOGRAPHY.label, color: PALETTE.gold, width: 48, marginTop: 4 },
  pathCol: { flex: 1, flexDirection: "row", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: SPACING.sm },
  path: { ...TYPOGRAPHY.body, color: COLORS.text, flexShrink: 1 },
  note: { ...TYPOGRAPHY.quote, fontSize: 16, lineHeight: 23, color: COLORS.textSecondary, marginTop: SPACING.lg },
  logout: { marginTop: SPACING.xl, alignItems: "flex-start" },
});
