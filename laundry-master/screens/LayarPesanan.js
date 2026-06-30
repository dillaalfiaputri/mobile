import React, { useMemo, useState } from 'react';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Teks from '../components/Teks';
import KartuPesanan from '../components/KartuPesanan';
import { colors } from '../theme/warna';
import { useAppStore } from '../store/AppStore';

export default function LayarPesanan({ navigation }) {
  const insets = useSafeAreaInsets();
  const { orders, toggleOrderDone, deleteOrder } = useAppStore();
  const [search, setSearch] = useState('');

  const filteredOrders = useMemo(() => {
    const keyword = search.toLowerCase();
    return orders.filter((order) => order.customerName.toLowerCase().includes(keyword));
  }, [orders, search]);

  const pendingOrders = filteredOrders.filter((order) => !order.isDone);
  const completedOrders = filteredOrders.filter((order) => order.isDone);

  const handleDeleteOrder = (order) => {
    Alert.alert('Hapus Pesanan', `Yakin ingin hapus pesanan ${order.customerName}?`, [
      { text: 'Batal', style: 'cancel' },
      { text: 'Hapus', style: 'destructive', onPress: () => deleteOrder(order.id) },
    ]);
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>
        <Teks style={styles.title}>Daftar Pesanan</Teks>

        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            value={search}
            onChangeText={setSearch}
            style={styles.searchInput}
            placeholder="Cari nama pelanggan"
            placeholderTextColor={colors.textMuted}
          />
        </View>

        <Teks style={styles.sectionTitle}>Aktif ({pendingOrders.length})</Teks>
        {pendingOrders.length === 0 ? (
          <Teks style={styles.emptyText}>Tidak ada pesanan aktif.</Teks>
        ) : (
          pendingOrders.map((item) => (
            <KartuPesanan
              key={item.id}
              order={item}
              checked={false}
              onPress={() => toggleOrderDone(item.id)}
              onEdit={() => navigation.navigate('AddOrder', { order: item })}
              onDelete={() => handleDeleteOrder(item)}
            />
          ))
        )}

        <Teks style={styles.sectionTitle}>Selesai ({completedOrders.length})</Teks>
        {completedOrders.length === 0 ? (
          <Teks style={styles.emptyText}>Belum ada pesanan selesai.</Teks>
        ) : (
          completedOrders.map((item) => (
            <KartuPesanan
              key={item.id}
              order={item}
              checked
              onPress={() => toggleOrderDone(item.id)}
              onDelete={() => handleDeleteOrder(item)}
            />
          ))
        )}
      </View>

      <Pressable
        android_ripple={{ color: '#dc2626' }}
        style={({ pressed }) => [
          styles.fab,
          { bottom: Math.max(insets.bottom, 8) + 12 },
          pressed && styles.pressed,
        ]}
        onPress={() => navigation.navigate('AddOrder')}
      >
        <Ionicons name="add" size={28} color="#FFFFFF" />
      </Pressable>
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
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
    marginBottom: 12,
  },
  searchBar: {
    height: 46,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.borderTint,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontFamily: 'Inter_400Regular',
    color: colors.textPrimary,
  },
  sectionTitle: {
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 10,
    fontSize: 15,
  },
  emptyText: {
    color: colors.textSecondary,
    marginBottom: 14,
    fontSize: 13,
  },
  fab: {
    position: 'absolute',
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 999,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  pressed: {
    opacity: 0.85,
  },
});