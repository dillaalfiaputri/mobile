import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Teks from './Teks';
import { colors } from '../theme/warna';
import { formatRupiah } from '../utils/formatUang';

export default function OrderCard({
  order,
  onPress,
  checked,
  compact,
  onEdit,
  onDelete,
  disablePress,
}) {
  return (
    <Pressable
      android_ripple={{ color: '#f3f4f6' }}
      onPress={disablePress ? undefined : onPress}
      style={({ pressed }) => [
        styles.card,
        checked && styles.checkedCard,
        pressed && !disablePress && styles.pressed,
      ]}
    >
      <View style={styles.row}>
        {!compact && <View style={[styles.checkbox, checked && styles.checkboxChecked]} />}
        <View style={styles.details}>
          <Teks style={[styles.name, checked && styles.checkedName]}>{order.customerName}</Teks>
          <Teks style={styles.meta}>
            {order.serviceName} - {order.weight} kg
          </Teks>
          <Teks style={styles.meta}>
            {order.id} - {order.receivedDate}
          </Teks>
        </View>
        <Teks style={styles.price}>{formatRupiah(order.totalPrice)}</Teks>
      </View>
      {(onEdit || onDelete) && (
        <View style={styles.actionsRow}>
          {onEdit ? (
            <Pressable
              android_ripple={{ color: '#e5e7eb' }}
              onPress={onEdit}
              style={({ pressed }) => [styles.actionBtn, pressed && styles.pressed]}
            >
              <Ionicons name="create-outline" size={14} color={colors.textPrimary} />
              <Teks style={styles.actionText}>Edit</Teks>
            </Pressable>
          ) : null}
          {onDelete ? (
            <Pressable
              android_ripple={{ color: '#fee2e2' }}
              onPress={onDelete}
              style={({ pressed }) => [
                styles.actionBtn,
                styles.deleteBtn,
                pressed && styles.pressed,
              ]}
            >
              <Ionicons name="trash-outline" size={14} color="#DC2626" />
              <Teks style={styles.deleteText}>Hapus</Teks>
            </Pressable>
          ) : null}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.borderTint,
    backgroundColor: '#FFFFFF',
    padding: 14,
    marginBottom: 10,
  },
  checkedCard: {
    backgroundColor: '#F9FAFB',
    opacity: 0.6,
  },
  pressed: {
    opacity: 0.82,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: colors.textMuted,
    marginRight: 12,
  },
  checkboxChecked: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  details: {
    flex: 1,
  },
  name: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    marginBottom: 2,
  },
  checkedName: {
    textDecorationLine: 'line-through',
  },
  meta: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  price: {
    color: colors.primary,
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    marginLeft: 10,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 10,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderTint,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginLeft: 8,
    backgroundColor: '#FFFFFF',
  },
  actionText: {
    fontSize: 12,
    marginLeft: 4,
  },
  deleteBtn: {
    borderColor: '#FECACA',
    backgroundColor: '#FEF2F2',
  },
  deleteText: {
    fontSize: 12,
    marginLeft: 4,
    color: '#DC2626',
  },
});