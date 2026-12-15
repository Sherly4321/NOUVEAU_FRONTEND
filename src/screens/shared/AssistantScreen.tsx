import React, { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { Button, Screen, ScreenHeader, StatusBadge, TextField, useServerError } from "../../components/ui";
import { COLORS, PALETTE, SPACING, TYPOGRAPHY } from "../../theme/tokens";
import { callRoute } from "../../api/client";
import { ROUTES, isPublished } from "../../api/contract";

/**
 * Conciergerie — assistant conversationnel, L14 (fiche 1).
 *
 * Accessible depuis les trois espaces, avec un état de disponibilité affiché honnêtement.
 * Conformément au contrat (§6.12, règle 4.3.5), l'application n'appelle AUCUN service externe
 * et ne contient AUCUNE clé : tout passe par le relais serveur POST /api/assistant/message,
 * l'état par GET /api/assistant/etat.
 */
type Availability = "attente_contrat" | "verification" | "disponible" | "indisponible";

interface Message { id: string; from: "user" | "assistant"; text: string }

function readAnswer(data: unknown): string {
  if (typeof data === "string") return data;
  const d = data as Record<string, unknown> | null;
  const text = d?.reponse ?? d?.message ?? d?.contenu;
  return typeof text === "string" ? text : "Réponse reçue sans texte lisible.";
}

export default function AssistantScreen() {
  const etatPublie = isPublished("assistantEtat");
  const messagePublie = isPublished("assistantMessage");
  const { showError, errorElement } = useServerError();
  const [question, setQuestion] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  const etat = useQuery({
    queryKey: ["assistant", "etat"],
    queryFn: () => callRoute<{ disponible?: boolean }>("assistantEtat"),
    enabled: etatPublie,
    retry: false,
  });

  const availability: Availability = !etatPublie
    ? "attente_contrat"
    : etat.isLoading
      ? "verification"
      : etat.isError || etat.data?.disponible === false
        ? "indisponible"
        : "disponible";

  const canSend = messagePublie && availability === "disponible" && question.trim().length > 0 && !sending;

  const send = async () => {
    const q = question.trim();
    if (!q) return;
    setSending(true);
    setMessages((m) => [...m, { id: `u${Date.now()}`, from: "user", text: q }]);
    setQuestion("");
    try {
      const data = await callRoute("assistantMessage", { body: { question: q } });
      setMessages((m) => [...m, { id: `a${Date.now()}`, from: "assistant", text: readAnswer(data) }]);
    } catch (e) {
      showError(e, "La conciergerie n'a pas pu répondre");
    } finally {
      setSending(false);
    }
  };

  const badge = {
    attente_contrat: <StatusBadge status="en_attente_contrat" size="md" />,
    verification: <StatusBadge status="en_attente" label="Vérification" size="md" />,
    disponible: <StatusBadge status="publiee" label="En service" size="md" />,
    indisponible: <StatusBadge status="refus" label="Hors service" size="md" />,
  }[availability];

  return (
    <Screen
      scroll={false}
      header={
        <ScreenHeader
          variant="tab"
          eyebrow="Conciergerie · L14"
          title="Posez votre question"
          subtitle="Réponses fondées sur les règles de la mutuelle et sur votre dossier, construites par le serveur."
          badge={badge}
        />
      }
    >
      {availability === "attente_contrat" ? (
        <View style={styles.notice}>
          <Text style={styles.noticeTitle}>Le relais serveur n'est pas encore publié.</Text>
          <Text style={styles.noticeText}>
            La conciergerie ouvrira dès que {ROUTES.assistantEtat.path} et {ROUTES.assistantMessage.path} seront servies par le backend
            commun (lot L14). Aucune clé de service n'est intégrée à l'application.
          </Text>
        </View>
      ) : null}

      <FlatList
        style={styles.list}
        data={messages}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) =>
          item.from === "user" ? (
            <Text style={styles.question}>« {item.text} »</Text>
          ) : (
            <View style={styles.answer}>
              <Text style={styles.answerLabel}>Réponse</Text>
              <Text style={styles.answerText}>{item.text}</Text>
            </View>
          )
        }
      />

      <View style={styles.composer}>
        <View style={styles.flex}>
          <TextField
            label="Votre question"
            value={question}
            onChangeText={setQuestion}
            editable={availability === "disponible"}
            placeholder={availability === "disponible" ? "Ex. : quel est le montant de la solidarité ?" : "Conciergerie fermée pour le moment"}
            onSubmitEditing={canSend ? send : undefined}
          />
        </View>
        <Button title="Envoyer" onPress={send} loading={sending} disabled={!canSend} style={styles.send} />
      </View>
      {errorElement}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  notice: { borderLeftWidth: 3, borderLeftColor: PALETTE.ochre, paddingLeft: SPACING.md, paddingVertical: SPACING.sm, backgroundColor: COLORS.surfaceMuted },
  noticeTitle: { ...TYPOGRAPHY.bodyStrong, color: COLORS.text },
  noticeText: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary, marginTop: 2 },
  list: { flex: 1, marginVertical: SPACING.lg },
  question: { ...TYPOGRAPHY.quote, color: COLORS.text, marginTop: SPACING.lg },
  answer: { borderLeftWidth: 2, borderLeftColor: PALETTE.gold, paddingLeft: SPACING.md, marginTop: SPACING.sm },
  answerLabel: { ...TYPOGRAPHY.label, color: PALETTE.gold },
  answerText: { ...TYPOGRAPHY.body, color: COLORS.text, marginTop: 2 },
  composer: { flexDirection: "row", alignItems: "flex-end", gap: SPACING.md, borderTopWidth: 2, borderTopColor: PALETTE.ink, paddingTop: SPACING.md },
  send: { marginBottom: SPACING.lg },
});
