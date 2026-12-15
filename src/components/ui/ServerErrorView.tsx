import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, RADIUS, SPACING, TYPOGRAPHY, withAlpha } from "../../theme/tokens";
import { ClassifiedError, ServerErrorKind, classifyServerError } from "../../errors/classifyServerError";
import { Button } from "./Button";
import { ModalCard } from "./ModalCard";

const KIND_STYLE: Record<ServerErrorKind, { color: string; icon: keyof typeof Ionicons.glyphMap }> = {
  invalid: { color: COLORS.warning, icon: "create-outline" },
  business: { color: COLORS.error, icon: "close-circle-outline" },
  forbidden: { color: COLORS.pending, icon: "lock-closed-outline" },
  outage: { color: COLORS.outage, icon: "cloud-offline-outline" },
};

export interface ServerErrorViewProps {
  /** Erreur brute (rejet du client API, Error…) ou déjà classée. */
  error: unknown;
  /** inline : sous un formulaire · block : remplace le contenu · modal : fenêtre. */
  mode?: "inline" | "block" | "modal";
  /** Titre contextuel (ex. « Dépôt impossible ») ; sinon titre de la catégorie. */
  title?: string;
  onRetry?: () => void;
  onClose?: () => void;
  visible?: boolean;
}

/**
 * Composant UNIQUE d'affichage d'erreur (fiche 1, tâche 6) : distingue entrée invalide,
 * refus métier, droit insuffisant et panne. « Réessayer » n'est proposé que pour une panne.
 */
export const ServerErrorView: React.FC<ServerErrorViewProps> = ({ error, mode = "block", title, onRetry, onClose, visible = true }) => {
  if (!error) return null;
  const e: ClassifiedError = classifyServerError(error);
  const s = KIND_STYLE[e.kind];
  const showRetry = !!onRetry && e.retryable;
  const heading = title ?? e.title;

  const details = e.fieldErrors.map((f) => (
    <Text key={f} style={styles.detail}>• {f}</Text>
  ));

  if (mode === "inline") {
    return (
      <View style={[styles.inline, { borderColor: withAlpha(s.color, "55"), backgroundColor: withAlpha(s.color, "12") }]} accessibilityRole="alert">
        <Ionicons name={s.icon} size={18} color={s.color} />
        <View style={styles.flex}>
          <Text style={[styles.inlineTitle, { color: s.color }]}>{heading}</Text>
          <Text style={styles.detail}>{e.message}</Text>
          {details}
        </View>
        {showRetry ? <Button title="Réessayer" size="sm" variant="ghost" onPress={onRetry!} /> : null}
      </View>
    );
  }

  const body = (
    <View style={styles.block} accessibilityRole="alert">
      <View style={[styles.iconCircle, { backgroundColor: withAlpha(s.color, "1A") }]}>
        <Ionicons name={s.icon} size={36} color={s.color} />
      </View>
      <Text style={styles.blockTitle}>{heading}</Text>
      <Text style={styles.blockMessage}>{e.message}</Text>
      {details}
      <View style={styles.actions}>
        {mode === "modal" && onClose ? <Button title="Fermer" variant="secondary" onPress={onClose} style={styles.flex} /> : null}
        {showRetry ? <Button title="Réessayer" icon="refresh" onPress={onRetry!} style={styles.flex} /> : null}
      </View>
    </View>
  );

  if (mode === "modal") {
    return (
      <ModalCard visible={visible} onRequestClose={onClose ?? (() => {})}>
        {body}
      </ModalCard>
    );
  }
  return body;
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  inline: { flexDirection: "row", alignItems: "flex-start", gap: SPACING.sm, padding: SPACING.sm + 4, borderRadius: RADIUS.md, borderWidth: 1, marginVertical: SPACING.sm },
  inlineTitle: { ...TYPOGRAPHY.label },
  detail: { ...TYPOGRAPHY.caption, color: COLORS.text },
  block: { alignItems: "center", paddingVertical: SPACING.lg, paddingHorizontal: SPACING.md },
  iconCircle: { width: 72, height: 72, borderRadius: 36, alignItems: "center", justifyContent: "center", marginBottom: SPACING.md },
  blockTitle: { ...TYPOGRAPHY.subtitle, color: COLORS.text, textAlign: "center" },
  blockMessage: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary, textAlign: "center", marginTop: SPACING.xs },
  actions: { flexDirection: "row", gap: SPACING.sm, marginTop: SPACING.md, alignSelf: "stretch", justifyContent: "center" },
});
