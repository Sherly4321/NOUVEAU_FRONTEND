import React from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import { COLORS, RADIUS, SHADOWS, SPACING } from "../../theme/tokens";

interface ModalCardProps {
  visible: boolean;
  onRequestClose: () => void;
  /** Fermer en touchant le fond (désactivé pendant un chargement). */
  dismissable?: boolean;
  children: React.ReactNode;
}

/** Fenêtre modale de base (fonctionne sur web, Android et iOS, contrairement à Alert.alert). */
export const ModalCard: React.FC<ModalCardProps> = ({ visible, onRequestClose, dismissable = true, children }) => (
  <Modal visible={visible} transparent animationType="fade" onRequestClose={onRequestClose}>
    <Pressable style={styles.overlay} onPress={dismissable ? onRequestClose : undefined} accessibilityLabel="Fermer">
      <Pressable style={styles.card} onPress={() => {}} accessibilityViewIsModal>
        <View>{children}</View>
      </Pressable>
    </Pressable>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: COLORS.overlay, alignItems: "center", justifyContent: "center", padding: SPACING.lg },
  card: {
    width: "100%", maxWidth: 420, backgroundColor: COLORS.background, borderRadius: RADIUS.xl,
    padding: SPACING.lg, ...SHADOWS.raised,
  },
});
