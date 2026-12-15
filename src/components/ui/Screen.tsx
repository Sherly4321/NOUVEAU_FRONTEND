import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { COLORS, SPACING } from "../../theme/tokens";
import { useResponsive } from "../../theme/useResponsive";

/** Corps de page commun : marges responsives et largeur maximale sur grand écran. */
export const Screen: React.FC<{ header?: React.ReactNode; children: React.ReactNode; scroll?: boolean }> = ({ header, children, scroll = true }) => {
  const { pagePadding, contentMaxWidth } = useResponsive();
  const inner = <View style={[styles.inner, !scroll && styles.fill, { padding: pagePadding, maxWidth: contentMaxWidth }]}>{children}</View>;
  return (
    <View style={styles.root}>
      {header}
      {scroll ? <ScrollView contentContainerStyle={styles.scroll}>{inner}</ScrollView> : inner}
    </View>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.surface },
  scroll: { paddingBottom: SPACING.xxl },
  inner: { width: "100%", alignSelf: "center" },
  fill: { flex: 1 },
});
