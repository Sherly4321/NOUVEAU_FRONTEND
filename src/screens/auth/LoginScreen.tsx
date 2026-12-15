import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button, ServerErrorView, TextField } from "../../components/ui";
import { Monogram } from "../../components/layout/Monogram";
import { COLORS, PALETTE, SPACING, TOUCH_MIN, TYPOGRAPHY } from "../../theme/tokens";
import { useResponsive } from "../../theme/useResponsive";
import { API_BASE_URL, isApiConfigured } from "../../api/client";
import { businessError, classifyServerError, invalidInputError } from "../../errors/classifyServerError";
import { AccountKind, useSession } from "../../session/SessionContext";

/**
 * Connexion — écran PROVISOIRE de la fondation, à remplacer par celui de Lorenzo Alan (L1).
 * Mise en page « écran partagé » : panneau émeraude de marque, formulaire sur papier crème.
 * Le formulaire n'est jamais démonté pendant la tentative : l'erreur reste visible.
 */
export default function LoginScreen() {
  const { connecter } = useSession();
  const { hasRail } = useResponsive();
  const insets = useSafeAreaInsets();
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
      // À la connexion, un 401 signifie « identifiants refusés », pas un manque de droits.
      const c = classifyServerError(e);
      setError(c.status === 401 ? { ...businessError(c.message), title: "Identifiants refusés", status: 401 } : e);
    } finally {
      setLoading(false);
    }
  };

  const brand = (
    <View style={[styles.brand, hasRail ? styles.brandSide : { paddingTop: insets.top + SPACING.xl }]}>
      <Monogram size={hasRail ? 64 : 48} />
      <View style={hasRail ? styles.brandBody : undefined}>
        <Text style={styles.brandEyebrow}>Mutuelle Mobile · Registre</Text>
        <Text style={[styles.brandTitle, !hasRail && { fontSize: 32, lineHeight: 38 }]}>
          La solidarité{"\n"}tenue avec rigueur.
        </Text>
        {hasRail ? (
          <Text style={styles.brandText}>
            Épargne, prêts, solidarité et renflouement : chaque opération est enregistrée, tracée et relue sur le serveur.
          </Text>
        ) : null}
      </View>
      {hasRail ? <Text style={styles.brandFoot}>Plateforme de gestion — frontend A</Text> : null}
    </View>
  );

  const form = (
    <View style={styles.form}>
      <Text style={styles.formEyebrow}>Accès sécurisé</Text>
      <Text style={styles.formTitle}>Connexion</Text>
      <View style={styles.goldRule} />

      <View style={styles.switch} accessibilityRole="tablist">
        {(["administration", "membre"] as AccountKind[]).map((k) => {
          const on = kind === k;
          return (
            <Pressable key={k} onPress={() => setKind(k)} accessibilityRole="tab" accessibilityState={{ selected: on }} style={[styles.switchItem, on && styles.switchOn]}>
              <Text style={[styles.switchText, on && styles.switchTextOn]}>{k === "administration" ? "Responsable" : "Membre"}</Text>
            </Pressable>
          );
        })}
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
      <TextField label="Mot de passe" value={password} onChangeText={setPassword} secureTextEntry autoComplete="password" onSubmitEditing={submit} required />

      {error ? <ServerErrorView error={error} mode="inline" title="Connexion impossible" onRetry={submit} /> : null}

      <Button title="Entrer" onPress={submit} loading={loading} fullWidth />

      <Text style={styles.server}>
        {isApiConfigured ? `Serveur · ${API_BASE_URL}` : "Serveur non configuré : créez le fichier .env (voir .env.example)."}
      </Text>
    </View>
  );

  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      {hasRail ? (
        <View style={styles.split}>
          {brand}
          <ScrollView style={styles.flex} contentContainerStyle={styles.formWrap} keyboardShouldPersistTaps="handled">{form}</ScrollView>
        </View>
      ) : (
        <ScrollView style={styles.flex} contentContainerStyle={{ paddingBottom: insets.bottom + SPACING.xl }} keyboardShouldPersistTaps="handled">
          {brand}
          <View style={styles.formMobile}>{form}</View>
        </ScrollView>
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  root: { flex: 1, backgroundColor: COLORS.surface },
  split: { flex: 1, flexDirection: "row" },

  brand: { backgroundColor: PALETTE.emerald, padding: SPACING.xl, gap: SPACING.lg },
  brandSide: { width: "44%", maxWidth: 560, justifyContent: "space-between", paddingVertical: SPACING.xxl },
  brandBody: { gap: SPACING.md },
  brandEyebrow: { ...TYPOGRAPHY.eyebrow, color: PALETTE.goldSoft },
  brandTitle: { ...TYPOGRAPHY.display, fontSize: 48, lineHeight: 54, color: PALETTE.paper, marginTop: SPACING.sm },
  brandText: { ...TYPOGRAPHY.body, color: COLORS.textOnDark, maxWidth: 420 },
  brandFoot: { ...TYPOGRAPHY.label, color: PALETTE.goldSoft },

  formWrap: { flexGrow: 1, justifyContent: "center", alignItems: "center", padding: SPACING.xl },
  formMobile: { padding: SPACING.lg },
  form: { width: "100%", maxWidth: 400 },
  formEyebrow: { ...TYPOGRAPHY.eyebrow, color: COLORS.textSecondary },
  formTitle: { ...TYPOGRAPHY.display, color: COLORS.text, marginTop: SPACING.sm },
  goldRule: { width: 56, height: 2, backgroundColor: PALETTE.gold, marginTop: SPACING.md, marginBottom: SPACING.xl },

  switch: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: COLORS.border, marginBottom: SPACING.xl },
  switchItem: { minHeight: TOUCH_MIN, justifyContent: "center", marginRight: SPACING.lg, borderBottomWidth: 2, borderBottomColor: "transparent", marginBottom: -1 },
  switchOn: { borderBottomColor: PALETTE.ink },
  switchText: { ...TYPOGRAPHY.label, color: COLORS.textLight },
  switchTextOn: { color: COLORS.text },

  server: { ...TYPOGRAPHY.caption, color: COLORS.textLight, marginTop: SPACING.lg },
});
