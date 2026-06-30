import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Teks from '../components/Teks';
import KartuStat from '../components/KartuStat';
import { useAppStore } from '../store/AppStore';
import { formatRupiah } from '../utils/formatUang';
import { colors } from '../theme/warna';

const PERIODS = [
  { id: 'day', label: 'Harian' },
  { id: 'week', label: 'Mingguan' },
  { id: 'month', label: 'Bulanan' },
];

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isSameWeek(date, now) {
  const current = new Date(now);
  const firstDayOffset = current.getDay() === 0 ? 6 : current.getDay() - 1;
  const start = new Date(current);
  start.setHours(0, 0, 0, 0);
  start.setDate(current.getDate() - firstDayOffset);
  const end = new Date(start);
  end.setDate(start.getDate() + 7);
  return date >= start && date < end;
}

function isSameMonth(date, now) {
  return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
}

function formatDate(dateValue) {
  return new Date(dateValue).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function LayarLaporan({ navigation }) {
  const { orders } = useAppStore();
  const [period, setPeriod] = useState('day');

  const now = new Date();
  const doneOrders = useMemo(() => orders.filter((o) => o.isDone && o.completedAt), [orders]);
  const filteredDoneOrders = useMemo(() => {
    const inRangeOrders = doneOrders.filter((order) => {
      const completedDate = new Date(order.completedAt);
      if (period === 'day') return isSameDay(completedDate, now);
      if (period === 'week') return isSameWeek(completedDate, now);
      return isSameMonth(completedDate, now);
    });
    return inRangeOrders.sort((a, b) => b.completedAt - a.completedAt);
  }, [doneOrders, now, period]);

  const periodRevenue = filteredDoneOrders.reduce((sum, o) => sum + (Number(o.totalPrice) || 0), 0);
  const periodKg = filteredDoneOrders.reduce((sum, o) => sum + (Number(o.weight) || 0), 0);
  const doneCount = filteredDoneOrders.length;

  const activeOrders = useMemo(() => orders.filter((o) => !o.isDone), [orders]);
  const activeRevenue = activeOrders.reduce((sum, o) => sum + (Number(o.totalPrice) || 0), 0);
  const activeCount = activeOrders.length;

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Teks style={styles.title}>Laporan</Teks>

        <View style={styles.periodRow}>
          {PERIODS.map((item) => {
            const active = item.id === period;
            return (
              <Pressable
                key={item.id}
                android_ripple={{ color: '#f3f4f6' }}
                onPress={() => setPeriod(item.id)}
                style={({ pressed }) => [
                  styles.periodButton,
                  active && styles.periodButtonActive,
                  pressed && styles.pressed,
                ]}
              >
                <Teks style={[styles.periodText, active && styles.periodTextActive]}>
                  {item.label}
                </Teks>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.gridRow}>
          <KartuStat label="Omzet" value={formatRupiah(periodRevenue)} bordered />
          <View style={styles.gap} />
          <KartuStat label="Pesanan Selesai" value={`${doneCount}`} bordered />
        </View>
        <View style={styles.gridRow}>
          <KartuStat label="Pemasukan Tertunda" value={formatRupiah(activeRevenue)} bordered />
          <View style={styles.gap} />
          <KartuStat label="Pesanan Aktif" value={`${activeCount}`} bordered />
        </View>
        <View style={styles.gridRow}>
          <KartuStat label="Total Kg (Selesai)" value={`${periodKg} kg`} bordered />
          <View style={styles.gap} />
          <KartuStat label="Semua Pesanan" value={`${orders.length}`} bordered />
        </View>

        <Teks style={styles.historyTitle}>Riwayat Pesanan</Teks>
        {filteredDoneOrders.length === 0 ? (
          <Teks style={styles.emptyText}>Belum ada pesanan selesai pada periode ini.</Teks>
        ) : (
          filteredDoneOrders.map((order) => (
            <Pressable
              key={order.id}
              android_ripple={{ color: '#f3f4f6' }}
              onPress={() => navigation.navigate('OrderDetail', { order })}
              style={({ pressed }) => [styles.historyCard, pressed && styles.pressedCard]}
            >
              <View style={styles.historyRow}>
                <Teks style={styles.customerName}>{order.customerName}</Teks>
                <Teks style={styles.price}>{formatRupiah(order.totalPrice)}</Teks>
              </View>
              <Teks style={styles.metaText}>
                {order.serviceName} - {order.weight} kg
              </Teks>
              <Teks style={styles.metaText}>Selesai: {formatDate(order.completedAt)}</Teks>
            </Pressable>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 20,
  },
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    marginBottom: 14,
  },
  periodRow: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  periodButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 8,
    marginRight: 8,
  },
  periodButtonActive: {
    backgroundColor: colors.bgTint,
    borderColor: colors.borderTint,
  },
  periodText: {
    fontFamily: 'Inter_500Medium',
    fontSize: 12,
    color: colors.textSecondary,
  },
  periodTextActive: {
    color: colors.primary,
  },
  gridRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  gap: {
    width: 10,
  },
  historyTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    marginTop: 8,
    marginBottom: 10,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  historyCard: {
    borderWidth: 1,
    borderColor: colors.borderTint,
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  pressedCard: {
    opacity: 0.88,
  },
  historyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  customerName: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 14,
  },
  price: {
    fontFamily: 'Inter_700Bold',
    color: colors.primary,
    fontSize: 13,
  },
  metaText: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  pressed: {
    opacity: 0.85,
  },
});