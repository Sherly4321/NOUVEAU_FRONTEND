import React from "react";
import { Modal, Pressable, StyleSheet, View } from "react-native";
import { COLORS, PALETTE, RADIUS, SPACING } from "../../theme/tokens";

interface ModalCardProps {
  visible: boolean;
  onRequestClose: () => void;
  /** Fermer en touchant le fond (désactivé pendant un chargement). */
  dismissable?: boolean;
  children: React.ReactNode;
}

/** Feuillet modal crème, filet or en tête. Fonctionne sur web, Android et iOS. */
export const ModalCard: React.FC<ModalCardProps> = ({ visible, onRequestClose, dismissable = true, children }) => (
  <Modal visible={visible} transparent animationType="fade" onRequestClose={onRequestClose}>
    <Pressable style={styles.overlay} onPress={dismissable ? onRequestClose : undefined} accessibilityLabel="Fermer">
      <Pressable style={styles.sheet} onPress={() => {}} accessibilityViewIsModal>
        <View>{children}</View>
      </Pressable>
    </Pressable>
  </Modal>
);

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: COLORS.overlay, alignItems: "center", justifyContent: "center", padding: SPACING.lg },
  sheet: {
    width: "100%", maxWidth: 460, backgroundColor: COLORS.background, borderRadius: RADIUS.sm,
    borderTopWidth: 3, borderTopColor: PALETTE.gold, padding: SPACING.lg,
  },
});
