import React from 'react';
import { StyleSheet, View } from 'react-native';
import Teks from './Teks';
import { colors } from '../theme/warna';

export default function StatCard({ label, value, bordered = false }) {
  return (
    <View style={[styles.card, bordered && styles.bordered]}>
      <Teks style={styles.label}>{label}</Teks>
      <Teks style={styles.value}>{value}</Teks>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.bgTint,
    borderRadius: 16,
    padding: 14,
    minHeight: 92,
    justifyContent: 'space-between',
  },
  bordered: {
    borderWidth: 1,
    borderColor: colors.borderTint,
    backgroundColor: '#FFFFFF',
  },
  label: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  value: {
    fontFamily: 'Inter_700Bold',
    fontSize: 20,
    color: colors.textPrimary,
  },
});
