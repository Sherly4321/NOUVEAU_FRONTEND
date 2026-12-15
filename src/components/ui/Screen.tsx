import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { COLORS, SPACING } from "../../theme/tokens";
import { useResponsive } from "../../theme/useResponsive";

/**
 * Corps de page « document » : fond papier, marges généreuses, largeur de lecture limitée.
 * L'en-tête (ScreenHeader) fait partie du flux de la page et défile avec elle.
 */
export const Screen: React.FC<{ header?: React.ReactNode; children: React.ReactNode; scroll?: boolean }> = ({ header, children, scroll = true }) => {
  const { pagePadding, contentMaxWidth } = useResponsive();
  const inner = (
    <View style={[styles.inner, !scroll && styles.fill, { padding: pagePadding, maxWidth: contentMaxWidth }]}>
      {header}
      {children}
    </View>
  );
  return <View style={styles.root}>{scroll ? <ScrollView contentContainerStyle={styles.scroll}>{inner}</ScrollView> : inner}</View>;
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.surface },
  scroll: { paddingBottom: SPACING.xxl },
  inner: { width: "100%" },
  fill: { flex: 1 },
});
