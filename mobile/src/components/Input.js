import React from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../theme/colors';

const Input = ({ label, error, multiline = false, ...props }, ref) => (
  <View style={styles.container}>
    {label ? <Text style={styles.label}>{label}</Text> : null}
    <TextInput
      {...props}
      ref={ref}
      style={[styles.input, error && styles.invalid]}
      multiline={multiline}
      placeholderTextColor={colors.textSecondary}
      accessibilityLabel={label}
    />
    {!!error && <Text style={styles.error}>{error}</Text>}
  </View>
);

const styles = StyleSheet.create({
  container: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '600', color: colors.textSecondary, marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    minHeight: 48,
    color: colors.text,
    backgroundColor: colors.white,
    textAlignVertical: 'top',
  },
  invalid: { borderColor: colors.error },
  error: { marginTop: 5, fontSize: 12, color: colors.error },
});

export default React.forwardRef(Input);
