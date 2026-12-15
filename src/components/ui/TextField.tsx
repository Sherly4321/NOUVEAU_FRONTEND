import React from "react";
import { StyleSheet, Text, TextInput, TextInputProps, View } from "react-native";
import { COLORS, PALETTE, SPACING, TOUCH_MIN, TYPOGRAPHY } from "../../theme/tokens";

export interface TextFieldProps extends TextInputProps {
  label: string;
  error?: string | null;
  helper?: string;
  required?: boolean;
}

/** Champ « formulaire bancaire » : libellé en capitales, saisie soulignée (pas d'encadré). */
export const TextField: React.FC<TextFieldProps> = ({ label, error, helper, required, style, ...inputProps }) => {
  const [focused, setFocused] = React.useState(false);
  return (
    <View style={styles.wrapper}>
      <Text style={[styles.label, focused && { color: COLORS.primary }]}>
        {label}
        {required ? <Text style={{ color: COLORS.accent }}> ·</Text> : null}
      </Text>
      <TextInput
        placeholderTextColor={COLORS.textLight}
        accessibilityLabel={label}
        {...inputProps}
        onFocus={(e) => { setFocused(true); inputProps.onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); inputProps.onBlur?.(e); }}
        style={[styles.input, focused && styles.inputFocused, !!error && styles.inputError, style]}
      />
      {error ? (
        <Text style={styles.error} accessibilityLiveRegion="polite">{error}</Text>
      ) : helper ? (
        <Text style={styles.helper}>{helper}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: { marginBottom: SPACING.lg },
  label: { ...TYPOGRAPHY.label, color: COLORS.textSecondary },
  input: {
    minHeight: TOUCH_MIN, borderBottomWidth: 1, borderColor: COLORS.borderStrong, paddingHorizontal: 0,
    paddingVertical: SPACING.sm, ...TYPOGRAPHY.body, fontSize: 17, color: COLORS.text, backgroundColor: "transparent",
  },
  inputFocused: { borderBottomWidth: 2, borderColor: PALETTE.gold },
  inputError: { borderColor: COLORS.error },
  error: { ...TYPOGRAPHY.caption, color: COLORS.error, marginTop: SPACING.xs },
  helper: { ...TYPOGRAPHY.caption, color: COLORS.textLight, marginTop: SPACING.xs },
});
