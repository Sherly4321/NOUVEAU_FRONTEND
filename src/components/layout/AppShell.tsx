import React, { useState } from "react";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS, PALETTE, RAIL_WIDTH, SPACING, TOUCH_MIN, TYPOGRAPHY } from "../../theme/tokens";
import { useResponsive } from "../../theme/useResponsive";
import { ROLE_LABELS, useSession } from "../../session/SessionContext";
import { MENU, ROMAN } from "../../navigation/menu";
import type { AppStackParamList, NavKey } from "../../navigation/types";
import { StatusBadge } from "../ui/StatusBadge";
import { Monogram } from "./Monogram";

/**
 * Coque de l'application connectée — rupture avec la barre d'onglets du frontend B :
 *  - grand écran (≥ 820) : rail latéral anthracite, entrées numérotées en chiffres romains ;
 *  - téléphone : barre supérieure fine + menu plein écran émeraude.
 */
export const AppShell: React.FC<{ active: NavKey; children: React.ReactNode }> = ({ active, children }) => {
  const { hasRail } = useResponsive();
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { user, espace, isReadOnly } = useSession();
  const insets = useSafeAreaInsets();
  const [menuOpen, setMenuOpen] = useState(false);
  if (!user || !espace) return <>{children}</>;
  const entries = MENU[espace];
  const go = (key: NavKey) => {
    setMenuOpen(false);
    if (key !== active) navigation.navigate(key);
  };
  const espaceLabel = espace === "admin" ? "Administration" : espace === "dashboard" ? "Tableau de bord" : "Espace membre";

  const identity = (
    <View style={styles.identity}>
      <Text style={styles.idName} numberOfLines={1}>{user.displayName}</Text>
      <Text style={styles.idRole}>{ROLE_LABELS[user.role]}</Text>
      {isReadOnly ? <View style={{ marginTop: SPACING.sm }}><StatusBadge status="lecture_seule" inverse /></View> : null}
    </View>
  );

  if (hasRail) {
    return (
      <View style={styles.row}>
        <View style={[styles.rail, { paddingTop: insets.top + SPACING.lg }]}>
          <View style={styles.brand}>
            <Monogram size={44} />
            <View>
              <Text style={styles.brandName}>Mutuelle</Text>
              <Text style={styles.brandSub}>{espaceLabel}</Text>
            </View>
          </View>
          <View style={styles.railRule} />
          <ScrollView style={styles.flex}>
            {entries.map((e, i) => {
              const on = e.key === active;
              return (
                <Pressable key={e.key} onPress={() => go(e.key)} accessibilityRole="link" accessibilityState={{ selected: on }}
                  style={({ pressed }) => [styles.railItem, on && styles.railItemOn, pressed && styles.railPressed]}>
                  <Text style={[styles.railNum, on && styles.railNumOn]}>{ROMAN[i]}</Text>
                  <View style={styles.flex}>
                    <Text style={[styles.railLabel, on && styles.railLabelOn]}>{e.label}</Text>
                    <Text style={styles.railHint}>{e.hint}</Text>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
          <View style={styles.railRule} />
          {identity}
        </View>
        <View style={styles.flex}>{children}</View>
      </View>
    );
  }

  const current = entries.find((e) => e.key === active);
  return (
    <View style={styles.flex}>
      <View style={[styles.topbar, { paddingTop: insets.top + SPACING.sm }]}>
        <Monogram size={32} />
        <Text style={styles.topTitle} numberOfLines={1}>{current?.label ?? "Mutuelle"}</Text>
        <Pressable onPress={() => setMenuOpen(true)} accessibilityRole="button" accessibilityLabel="Ouvrir le menu" style={styles.menuBtn}>
          <Text style={styles.menuBtnText}>Menu</Text>
          <View style={styles.burger}><View style={styles.burgerLine} /><View style={[styles.burgerLine, { width: 12 }]} /></View>
        </Pressable>
      </View>
      <View style={styles.flex}>{children}</View>

      <Modal visible={menuOpen} animationType="fade" onRequestClose={() => setMenuOpen(false)}>
        <View style={[styles.menu, { paddingTop: insets.top + SPACING.md, paddingBottom: insets.bottom + SPACING.lg }]}>
          <View style={styles.menuHead}>
            <Monogram size={36} />
            <Pressable onPress={() => setMenuOpen(false)} accessibilityRole="button" accessibilityLabel="Fermer le menu" style={styles.menuBtn}>
              <Text style={styles.menuBtnText}>Fermer  ✕</Text>
            </Pressable>
          </View>
          <Text style={styles.menuEyebrow}>{espaceLabel}</Text>
          <ScrollView style={styles.flex}>
            {entries.map((e, i) => {
              const on = e.key === active;
              return (
                <Pressable key={e.key} onPress={() => go(e.key)} accessibilityRole="link" accessibilityState={{ selected: on }} style={styles.menuItem}>
                  <Text style={styles.menuNum}>{ROMAN[i]}</Text>
                  <View style={styles.flex}>
                    <Text style={[styles.menuLabel, on && { color: PALETTE.gold }]}>{e.label}</Text>
                    <Text style={styles.menuHint}>{e.hint}</Text>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
          {identity}
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: { flex: 1, flexDirection: "row", backgroundColor: COLORS.surface },

  rail: { width: RAIL_WIDTH, backgroundColor: PALETTE.ink, paddingHorizontal: SPACING.lg, paddingBottom: SPACING.lg },
  brand: { flexDirection: "row", alignItems: "center", gap: SPACING.md },
  brandName: { ...TYPOGRAPHY.subtitle, color: PALETTE.paper },
  brandSub: { ...TYPOGRAPHY.eyebrow, fontSize: 9, color: PALETTE.goldSoft },
  railRule: { height: 1, backgroundColor: PALETTE.inkLine, marginVertical: SPACING.lg },
  railItem: { flexDirection: "row", gap: SPACING.md, paddingVertical: SPACING.md, paddingLeft: SPACING.sm, borderLeftWidth: 2, borderLeftColor: "transparent", minHeight: TOUCH_MIN },
  railItemOn: { borderLeftColor: PALETTE.gold, backgroundColor: PALETTE.inkSoft },
  railPressed: { backgroundColor: PALETTE.inkSoft },
  railNum: { ...TYPOGRAPHY.label, color: COLORS.textOnDark, width: 26, marginTop: 4 },
  railNumOn: { color: PALETTE.gold },
  railLabel: { ...TYPOGRAPHY.bodyStrong, color: COLORS.textOnDark },
  railLabelOn: { color: PALETTE.paper },
  railHint: { ...TYPOGRAPHY.caption, fontSize: 12, color: PALETTE.slate },

  identity: { paddingTop: SPACING.sm },
  idName: { ...TYPOGRAPHY.subtitle, fontSize: 18, color: PALETTE.paper },
  idRole: { ...TYPOGRAPHY.eyebrow, fontSize: 9, color: PALETTE.goldSoft, marginTop: 2 },

  topbar: { flexDirection: "row", alignItems: "center", gap: SPACING.md, backgroundColor: PALETTE.ink, paddingHorizontal: SPACING.md, paddingBottom: SPACING.sm },
  topTitle: { ...TYPOGRAPHY.label, color: PALETTE.paper, flex: 1 },
  menuBtn: { flexDirection: "row", alignItems: "center", gap: SPACING.sm, minHeight: TOUCH_MIN, paddingHorizontal: SPACING.sm },
  menuBtnText: { ...TYPOGRAPHY.label, color: PALETTE.goldSoft },
  burger: { gap: 4, alignItems: "flex-end" },
  burgerLine: { width: 18, height: 1.5, backgroundColor: PALETTE.goldSoft },

  menu: { flex: 1, backgroundColor: PALETTE.emerald, paddingHorizontal: SPACING.lg },
  menuHead: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  menuEyebrow: { ...TYPOGRAPHY.eyebrow, color: PALETTE.goldSoft, marginTop: SPACING.xl, marginBottom: SPACING.md },
  menuItem: { flexDirection: "row", gap: SPACING.md, paddingVertical: SPACING.md, borderBottomWidth: 1, borderBottomColor: PALETTE.emeraldSoft, minHeight: TOUCH_MIN },
  menuNum: { ...TYPOGRAPHY.label, color: PALETTE.gold, width: 28, marginTop: 10 },
  menuLabel: { ...TYPOGRAPHY.title, color: PALETTE.paper },
  menuHint: { ...TYPOGRAPHY.caption, color: COLORS.textOnDark },
});
