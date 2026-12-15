import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, Text, View } from "react-native";
import { COLORS, PALETTE, SPACING, TYPOGRAPHY } from "../../theme/tokens";

export interface LoaderProps {
  label?: string;
  fullScreen?: boolean;
}

/** Chargement : un filet or qui court sur une ligne de registre. */
export const Loader: React.FC<LoaderProps> = ({ label = "Chargement", fullScreen = false }) => {
  const x = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(Animated.timing(x, { toValue: 1, duration: 1200, easing: Easing.inOut(Easing.quad), useNativeDriver: false }));
    loop.start();
    return () => loop.stop();
  }, [x]);
  const left = x.interpolate({ inputRange: [0, 1], outputRange: ["-30%", "100%"] });
  return (
    <View style={[styles.wrap, fullScreen && styles.full]} accessibilityRole="progressbar" accessibilityLabel={label}>
      <View style={styles.track}>
        <Animated.View style={[styles.bar, { left }]} />
      </View>
      {label ? <Text style={styles.label}>{label}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { alignItems: "center", justifyContent: "center", paddingVertical: SPACING.xl },
  full: { flex: 1, backgroundColor: COLORS.surface },
  track: { width: 160, height: 2, backgroundColor: COLORS.border, overflow: "hidden" },
  bar: { position: "absolute", top: 0, bottom: 0, width: "30%", backgroundColor: PALETTE.gold },
  label: { ...TYPOGRAPHY.label, color: COLORS.textSecondary, marginTop: SPACING.md },
});
