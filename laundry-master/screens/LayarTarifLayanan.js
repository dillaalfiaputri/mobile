import React, { useState } from 'react';
import { Alert, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Teks from '../components/Teks';
import KolomInput from '../components/KolomInput';
import { colors } from '../theme/warna';
import { useAppStore } from '../store/AppStore';

export default function LayarTarifLayanan() {
  const { rates, setRates } = useAppStore();
  const [basicRate, setBasicRate] = useState(String(rates.cuci ?? 5000));
  const [ironRate, setIronRate] = useState(String(rates.setrika ?? 7000));
  const [fullRate, setFullRate] = useState(String(rates.lengkap ?? 9000));

  const handleSave = () => {
    const next = {
      cuci: Number(basicRate) || 0,
      setrika: Number(ironRate) || 0,
      lengkap: Number(fullRate) || 0,
    };
    setRates(next);
    Alert.alert('Berhasil', 'Perubahan tarif berhasil disimpan!');
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>
        <Teks style={styles.title}>Tarif Layanan</Teks>
        <Teks style={styles.subtitle}>Atur harga per kilogram</Teks>

        <KolomInput
          label="Cuci Saja per Kg (Rp)"
          value={basicRate}
          onChangeText={setBasicRate}
          keyboardType="numeric"
          placeholder="Masukkan harga"
        />
        <KolomInput
          label="Cuci + Setrika per Kg (Rp)"
          value={ironRate}
          onChangeText={setIronRate}
          keyboardType="numeric"
          placeholder="Masukkan harga"
        />
        <KolomInput
          label="Cuci + Setrika + Lipat per Kg (Rp)"
          value={fullRate}
          onChangeText={setFullRate}
          keyboardType="numeric"
          placeholder="Masukkan harga"
        />

        <Pressable
          android_ripple={{ color: '#dc2626' }}
          style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          onPress={handleSave}
        >
          <Teks style={styles.buttonText}>Simpan Perubahan</Teks>
        </Pressable>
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
  title: {
    fontFamily: 'Inter_700Bold',
    fontSize: 22,
  },
  subtitle: {
    marginTop: 4,
    marginBottom: 16,
    color: colors.textSecondary,
  },
  button: {
    marginTop: 8,
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
  },
  pressed: {
    opacity: 0.85,
  },
});
