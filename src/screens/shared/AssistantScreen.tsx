import React, { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useQuery } from "@tanstack/react-query";
import { Button, Card, Screen, ScreenHeader, StatusBadge, TextField, useServerError } from "../../components/ui";
import { COLORS, RADIUS, SPACING, TYPOGRAPHY } from "../../theme/tokens";
import { callRoute } from "../../api/client";
import { ROUTES, isPublished } from "../../api/contract";

/**
 * Assistant conversationnel — L14 (fiche 1).
 *
 * Point d'entrée accessible depuis les trois espaces, avec un état de disponibilité
 * affiché honnêtement. Conformément au contrat (§6.12, règle 4.3.5), l'application
 * n'appelle AUCUN service externe et ne contient AUCUNE clé : tout passe par le relais
 * serveur POST /api/assistant/message, l'état par GET /api/assistant/etat.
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
      showError(e, "L'assistant n'a pas pu répondre");
    } finally {
      setSending(false);
    }
  };

  const badge = {
    attente_contrat: <StatusBadge status="en_attente_contrat" size="md" />,
    verification: <StatusBadge status="en_attente" label="Vérification…" size="md" />,
    disponible: <StatusBadge status="publiee" label="En ligne" size="md" />,
    indisponible: <StatusBadge status="refus" label="Service indisponible" size="md" />,
  }[availability];

  return (
    <Screen scroll={false} header={<ScreenHeader variant="tab" title="Assistant" subtitle="Questions sur la mutuelle" icon="chatbubbles" badge={badge} />}>
      {availability === "attente_contrat" ? (
        <Card accentColor={COLORS.warning}>
          <Text style={styles.h}>Relais serveur pas encore publié</Text>
          <Text style={styles.p}>
            L'assistant répondra dès que les routes {ROUTES.assistantEtat.path} et {ROUTES.assistantMessage.path} seront servies
            par le backend commun (lot L14, Milene). Aucune clé de service n'est intégrée à l'application.
          </Text>
        </Card>
      ) : null}

      <FlatList
        style={styles.list}
        data={messages}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.from === "user" ? styles.mine : styles.theirs]}>
            <Text style={item.from === "user" ? styles.mineText : styles.theirsText}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.composer}>
        <View style={styles.flex}>
          <TextField
            label="Votre question"
            value={question}
            onChangeText={setQuestion}
            editable={availability === "disponible"}
            placeholder={availability === "disponible" ? "Ex. : quel est le montant de la solidarité ?" : "Assistant indisponible pour le moment"}
            onSubmitEditing={canSend ? send : undefined}
          />
        </View>
        <Button title="Envoyer" icon="send" onPress={send} loading={sending} disabled={!canSend} style={styles.send} />
      </View>
      {errorElement}
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  h: { ...TYPOGRAPHY.bodyStrong, color: COLORS.text },
  p: { ...TYPOGRAPHY.caption, color: COLORS.textSecondary, marginTop: SPACING.xs },
  list: { flex: 1, marginVertical: SPACING.md },
  bubble: { maxWidth: "85%", padding: SPACING.sm + 4, borderRadius: RADIUS.lg, marginBottom: SPACING.sm },
  mine: { alignSelf: "flex-end", backgroundColor: COLORS.primary },
  theirs: { alignSelf: "flex-start", backgroundColor: COLORS.background, borderWidth: 1, borderColor: COLORS.border },
  mineText: { ...TYPOGRAPHY.body, color: COLORS.textInverse },
  theirsText: { ...TYPOGRAPHY.body, color: COLORS.text },
  composer: { flexDirection: "row", alignItems: "flex-end", gap: SPACING.sm },
  send: { marginBottom: SPACING.md },
});
