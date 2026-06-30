import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import Teks from '../components/Teks';
import { colors } from '../theme/warna';
import { formatRupiah } from '../utils/formatUang';
import { useAppStore } from '../store/AppStore';

function ReceiptRow({ label, value, highlight }) {
  return (
    <View style={styles.row}>
      <Teks style={styles.label}>{label}</Teks>
      <Teks style={[styles.value, highlight && styles.valueHighlight]}>{value}</Teks>
    </View>
  );
}

function formatDateTime(ts) {
  if (!ts) return '-';
  try {
    return new Date(ts).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch (e) {
    return '-';
  }
}

export default function LayarStrukPesanan({ navigation, route }) {
  const { orders } = useAppStore();
  const order = route.params?.order || orders[0];

  if (!order) {
    return (
      <SafeAreaView edges={['top']} style={styles.safe}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Pressable
              android_ripple={{ color: '#e5e7eb', borderless: true }}
              style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
            </Pressable>
            <Teks style={styles.title}>Struk</Teks>
          </View>
          <Teks style={{ color: colors.textSecondary }}>
            Pesanan tidak ditemukan.
          </Teks>
        </View>
      </SafeAreaView>
    );
  }

  const weight = Number(order.weight) || 0;
  const totalPrice = Number(order.totalPrice) || 0;
  const pricePerKg = weight > 0 ? Math.round(totalPrice / weight) : 0;
  const statusText = order.isDone ? 'Selesai' : 'Belum Selesai';

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable
            android_ripple={{ color: '#e5e7eb', borderless: true }}
            style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
          </Pressable>
          <Teks style={styles.title}>Struk</Teks>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <View style={styles.receiptCard}>
            <View style={styles.receiptHeader}>
              <Teks style={styles.receiptBrand}>Viwash</Teks>
              <Teks style={styles.receiptMeta}>Manajemen Laundry</Teks>
            </View>

            <View style={styles.dashed} />

            <ReceiptRow label="ID Pesanan" value={order.id} />
            <ReceiptRow label="Status" value={statusText} highlight={order.isDone} />
            <ReceiptRow label="Waktu Selesai" value={formatDateTime(order.completedAt)} />

            <View style={styles.dashed} />

            <ReceiptRow label="Pelanggan" value={order.customerName} />
            <ReceiptRow label="Nomor HP" value={order.phone} />

            <View style={styles.dashed} />

            <ReceiptRow label="Layanan" value={order.serviceName} />
            <ReceiptRow label="Berat" value={`${weight} kg`} />
            <ReceiptRow label="Harga / Kg" value={formatRupiah(pricePerKg)} />

            <View style={styles.totalRow}>
              <Teks style={styles.totalLabel}>TOTAL</Teks>
              <Teks style={styles.totalValue}>{formatRupiah(totalPrice)}</Teks>
            </View>

            <View style={styles.dashed} />

            <ReceiptRow label="Diterima" value={order.receivedDate} />
            <ReceiptRow label="Estimasi Selesai" value={order.estimatedDate} />

            <View style={styles.receiptFooter}>
              <Teks style={styles.thanks}>Terima kasih.</Teks>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 6,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bgTint,
    marginRight: 10,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 18,
  },
  scrollContent: {
    paddingBottom: 16,
  },
  receiptCard: {
    borderWidth: 1,
    borderColor: colors.borderTint,
    borderRadius: 16,
    padding: 14,
    backgroundColor: '#FFFFFF',
  },
  receiptHeader: {
    alignItems: 'center',
    paddingVertical: 6,
  },
  receiptBrand: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
  },
  receiptMeta: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  dashed: {
    borderTopWidth: 1,
    borderTopColor: colors.borderTint,
    borderStyle: 'dashed',
    marginVertical: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    color: colors.textSecondary,
    fontSize: 12,
    flex: 1,
    paddingRight: 10,
  },
  value: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
    maxWidth: '58%',
    textAlign: 'right',
  },
  valueHighlight: {
    color: colors.primary,
    fontFamily: 'Inter_700Bold',
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 6,
    paddingBottom: 2,
  },
  totalLabel: {
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
    letterSpacing: 0.6,
  },
  totalValue: {
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    color: colors.primary,
  },
  receiptFooter: {
    alignItems: 'center',
    paddingTop: 6,
  },
  thanks: {
    color: colors.textMuted,
    fontSize: 12,
  },
  pressed: {
    opacity: 0.85,
  },
});
