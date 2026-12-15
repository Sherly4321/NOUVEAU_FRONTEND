import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { COLORS, PALETTE, SPACING, TYPOGRAPHY } from "../../theme/tokens";
import { ClassifiedError, ServerErrorKind, classifyServerError } from "../../errors/classifyServerError";
import { Button } from "./Button";
import { ModalCard } from "./ModalCard";

const KIND: Record<ServerErrorKind, { color: string; code: string }> = {
  invalid: { color: PALETTE.ochre, code: "E1 · Saisie" },
  business: { color: PALETTE.bordeaux, code: "E2 · Règle" },
  forbidden: { color: PALETTE.slate, code: "E3 · Droits" },
  outage: { color: PALETTE.ink, code: "E4 · Service" },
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
 * Composant UNIQUE d'affichage d'erreur (fiche 1, tâche 6) : entrée invalide, refus métier,
 * droit insuffisant, panne. Présentation « avis » : code de catégorie, titre serif, filet coloré.
 * « Réessayer » n'est proposé que pour une panne.
 */
export const ServerErrorView: React.FC<ServerErrorViewProps> = ({ error, mode = "block", title, onRetry, onClose, visible = true }) => {
  if (!error) return null;
  const e: ClassifiedError = classifyServerError(error);
  const k = KIND[e.kind];
  const showRetry = !!onRetry && e.retryable;
  const heading = title ?? e.title;
  const details = e.fieldErrors.map((f) => <Text key={f} style={styles.detail}>— {f}</Text>);

  if (mode === "inline") {
    return (
      <View style={[styles.inline, { borderLeftColor: k.color }]} accessibilityRole="alert">
        <Text style={[styles.code, { color: k.color }]}>{k.code} · {e.title}</Text>
        <Text style={styles.inlineTitle}>{heading}</Text>
        <Text style={styles.detail}>{e.message}</Text>
        {details}
        {showRetry ? <Button title="Réessayer" variant="ghost" size="sm" onPress={onRetry!} /> : null}
      </View>
    );
  }

  const body = (
    <View style={[styles.block, mode === "block" && styles.blockFramed, { borderTopColor: k.color }]} accessibilityRole="alert">
      <Text style={[styles.code, { color: k.color }]}>{k.code}</Text>
      <Text style={styles.blockTitle}>{heading}</Text>
      <Text style={styles.blockMessage}>{e.message}</Text>
      {details}
      <View style={styles.actions}>
        {mode === "modal" && onClose ? <Button title="Fermer" variant="secondary" onPress={onClose} style={styles.flex} /> : null}
        {showRetry ? <Button title="Réessayer" onPress={onRetry!} style={styles.flex} /> : null}
      </View>
    </View>
  );

  if (mode === "modal") {
    return <ModalCard visible={visible} onRequestClose={onClose ?? (() => {})}>{body}</ModalCard>;
  }
  return body;
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  code: { ...TYPOGRAPHY.eyebrow },
  inline: { borderLeftWidth: 3, paddingLeft: SPACING.md, paddingVertical: SPACING.sm, marginVertical: SPACING.md, backgroundColor: COLORS.surfaceMuted },
  inlineTitle: { ...TYPOGRAPHY.bodyStrong, color: COLORS.text, marginTop: 2 },
  detail: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary },
  block: { paddingVertical: SPACING.md },
  blockFramed: { borderTopWidth: 3, backgroundColor: COLORS.background, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.lg, borderWidth: 1, borderColor: COLORS.border },
  blockTitle: { ...TYPOGRAPHY.subtitle, color: COLORS.text, marginTop: SPACING.sm },
  blockMessage: { ...TYPOGRAPHY.body, color: COLORS.textSecondary, marginTop: SPACING.xs },
  actions: { flexDirection: "row", gap: SPACING.sm, marginTop: SPACING.lg },
});
