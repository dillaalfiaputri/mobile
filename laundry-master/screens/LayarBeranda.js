import React from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Teks from '../components/Teks';
import KartuStat from '../components/KartuStat';
import { colors } from '../theme/warna';
import { formatRupiah } from '../utils/formatUang';
import { useAppStore } from '../store/AppStore';

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function LayarBeranda({ navigation }) {
  const { orders } = useAppStore();
  const latestOrders = orders.slice(0, 3);
  const totalOrders = orders.length;
  const totalKg = orders.reduce((sum, order) => sum + (Number(order.weight) || 0), 0);
  const revenueToday = orders.reduce((sum, order) => {
    if (!order.isDone || !order.completedAt) return sum;
    const completedDate = new Date(order.completedAt);
    if (!isSameDay(completedDate, new Date())) return sum;
    return sum + (Number(order.total) || 0);
  }, 0);

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>
        <Teks style={styles.date}>
          {new Date().toLocaleDateString('id-ID', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </Teks>
        <Teks style={styles.greeting}>Halo, Admin</Teks>

        <View style={styles.revenueCard}>
          <Teks style={styles.revenueLabel}>Pendapatan Hari Ini</Teks>
          <Teks style={styles.revenueValue}>{formatRupiah(revenueToday)}</Teks>
        </View>

        <View style={styles.statsRow}>
          <KartuStat label="Total Pesanan" value={`${totalOrders}`} />
          <View style={styles.statsGap} />
          <KartuStat label="Total Cucian" value={`${totalKg} kg`} />
        </View>

        <Teks style={styles.sectionTitle}>Pesanan Terbaru</Teks>
        {latestOrders.length === 0 ? (
          <View style={styles.emptyCard}>
            <Teks style={styles.emptyTitle}>Belum ada pesanan.</Teks>
            <Teks style={styles.emptySubtitle}>
              Buka tab Pesanan untuk menambahkan pesanan pertama.
            </Teks>
          </View>
        ) : (
          <FlatList
            data={latestOrders}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <Pressable
                android_ripple={{ color: '#f3f4f6' }}
                style={({ pressed }) => [styles.orderRow, pressed && styles.pressed]}
                onPress={() => navigation.navigate('OrderDetail', { order: item })}
              >
                <View style={styles.orderTextWrap}>
                  <Teks style={styles.orderName}>{item.customerName}</Teks>
                  <Teks style={styles.orderService}>{item.service}</Teks>
                </View>
                <Teks style={styles.orderPrice}>{formatRupiah(item.total)}</Teks>
              </Pressable>
            )}
            contentContainerStyle={styles.listContent}
          />
        )}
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
    paddingTop: 8,
  },
  date: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  greeting: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    marginBottom: 14,
  },
  revenueCard: {
    backgroundColor: colors.primary,
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  revenueLabel: {
    color: '#FFFFFF',
    opacity: 0.85,
    marginBottom: 8,
  },
  revenueValue: {
    color: '#FFFFFF',
    fontFamily: 'Inter_700Bold',
    fontSize: 26,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 18,
  },
  statsGap: {
    width: 10,
  },
  sectionTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    marginBottom: 10,
  },
  orderRow: {
    borderWidth: 1,
    borderColor: colors.borderTint,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  orderTextWrap: {
    flex: 1,
  },
  orderName: {
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 1,
  },
  orderService: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  orderPrice: {
    color: colors.primary,
    fontFamily: 'Inter_700Bold',
    fontSize: 13,
  },
  listContent: {
    paddingBottom: 120,
  },
  emptyCard: {
    borderWidth: 1,
    borderColor: colors.borderTint,
    borderRadius: 14,
    padding: 14,
    backgroundColor: '#FFFFFF',
    marginBottom: 10,
  },
  emptyTitle: {
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 6,
  },
  emptySubtitle: {
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
  },
  pressed: {
    opacity: 0.85,
  },
});
