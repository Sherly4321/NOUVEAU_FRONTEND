import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Button, Card, ServerErrorView, TextField } from "../../components/ui";
import { COLORS, RADIUS, SPACING, TOUCH_MIN, TYPOGRAPHY } from "../../theme/tokens";
import { API_BASE_URL, isApiConfigured } from "../../api/client";
import { invalidInputError } from "../../errors/classifyServerError";
import { AccountKind, useSession } from "../../session/SessionContext";

/**
 * Connexion — écran PROVISOIRE de la fondation, à remplacer par celui de Lorenzo Alan (L1).
 * Il ne fait que transmettre les identifiants aux deux routes du contrat ; l'erreur reste
 * affichée sur la page (le formulaire n'est jamais démonté pendant la tentative).
 */
export default function LoginScreen() {
  const { connecter } = useSession();
  const [kind, setKind] = useState<AccountKind>("administration");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<unknown>(null);

  const submit = async () => {
    setError(null);
    if (!login.trim() || !password) {
      setError(invalidInputError("Saisissez votre identifiant et votre mot de passe."));
      return;
    }
    setLoading(true);
    try {
      await connecter(login.trim().toLowerCase(), password, kind);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.logo}>
          <Ionicons name="people-circle" size={64} color={COLORS.primary} />
          <Text style={styles.title}>Mutuelle</Text>
          <Text style={styles.subtitle}>Connexion</Text>
        </View>

        <Card style={styles.card}>
          <View style={styles.switch} accessibilityRole="tablist">
            {(["administration", "membre"] as AccountKind[]).map((k) => (
              <TouchableOpacity
                key={k}
                style={[styles.switchItem, kind === k && styles.switchActive]}
                onPress={() => setKind(k)}
                accessibilityRole="tab"
                accessibilityState={{ selected: kind === k }}
              >
                <Text style={[styles.switchText, kind === k && styles.switchTextActive]}>
                  {k === "administration" ? "Responsable" : "Membre"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <TextField
            label={kind === "administration" ? "Identifiant du poste" : "Adresse e-mail"}
            value={login}
            onChangeText={setLogin}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="username"
            required
          />
          <TextField
            label="Mot de passe"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoComplete="password"
            onSubmitEditing={submit}
            required
          />

          {error ? <ServerErrorView error={error} mode="inline" title="Connexion impossible" onRetry={submit} /> : null}

          <Button title="Se connecter" icon="log-in-outline" onPress={submit} loading={loading} fullWidth />
        </Card>

        <Text style={styles.server}>
          {isApiConfigured ? `Serveur : ${API_BASE_URL}` : "Serveur non configuré : créez le fichier .env (voir .env.example)."}
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.surface },
  scroll: { flexGrow: 1, justifyContent: "center", padding: SPACING.lg, alignItems: "center" },
  logo: { alignItems: "center", marginBottom: SPACING.lg },
  title: { ...TYPOGRAPHY.display, color: COLORS.text },
  subtitle: { ...TYPOGRAPHY.body, color: COLORS.textSecondary },
  card: { width: "100%", maxWidth: 420 },
  switch: { flexDirection: "row", backgroundColor: COLORS.surfaceMuted, borderRadius: RADIUS.md, padding: 4, marginBottom: SPACING.lg },
  switchItem: { flex: 1, minHeight: TOUCH_MIN - 4, borderRadius: RADIUS.sm, alignItems: "center", justifyContent: "center" },
  switchActive: { backgroundColor: COLORS.background },
  switchText: { ...TYPOGRAPHY.bodyStrong, color: COLORS.textSecondary },
  switchTextActive: { color: COLORS.primary },
  server: { ...TYPOGRAPHY.caption, color: COLORS.textLight, marginTop: SPACING.lg, textAlign: "center" },
});
