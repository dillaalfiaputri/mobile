import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Teks from './Teks';
import { colors } from '../theme/warna';

export default function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
  editable = true,
}) {
  return (
    <View style={styles.container}>
      <Teks style={styles.label}>{label}</Teks>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        editable={editable}
        placeholderTextColor={colors.textMuted}
        style={[styles.input, !editable && styles.readonlyInput]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  label: {
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 8,
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.borderTint,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
    backgroundColor: '#FFFFFF',
  },
  readonlyInput: {
    backgroundColor: colors.bgTint,
  },
});
