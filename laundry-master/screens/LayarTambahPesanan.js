import React, { useMemo, useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import Teks from '../components/Teks';
import KolomInput from '../components/KolomInput';
import { colors } from '../theme/warna';
import { formatRupiah } from '../utils/formatUang';
import { serviceOptions } from '../data/pilihanLayanan';
import { useAppStore } from '../store/AppStore';

function formatDate(date) {
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function parseWeightKgInput(raw) {
  if (raw == null || raw === '') {
    return NaN;
  }
  const normalized = String(raw).trim().replace(',', '.');
  if (normalized === '' || normalized === '.') {
    return NaN;
  }
  const n = Number(normalized);
  return Number.isFinite(n) && n >= 0 ? n : NaN;
}

export default function LayarTambahPesanan({ navigation, route }) {
  const { addOrder, updateOrder, rates } = useAppStore();
  const editingOrder = route?.params?.order;
  const isEditMode = Boolean(editingOrder);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [weight, setWeight] = useState('');
  const [serviceId, setServiceId] = useState(serviceOptions[0].id);
  const [receivedDate, setReceivedDate] = useState(new Date());
  const [estimatedDateManual, setEstimatedDateManual] = useState(null);
  const [showReceivedPicker, setShowReceivedPicker] = useState(false);
  const [showEstimatePicker, setShowEstimatePicker] = useState(false);

  const selectedService = useMemo(
    () => serviceOptions.find((item) => item.id === serviceId) || serviceOptions[0],
    [serviceId]
  );

  React.useEffect(() => {
    if (!editingOrder) {
      setCustomerName('');
      setPhone('');
      setWeight('');
      setServiceId(serviceOptions[0].id);
      const today = new Date();
      setReceivedDate(today);
      setEstimatedDateManual(null);
      return;
    }

    setCustomerName(editingOrder.customerName || '');
    setPhone(editingOrder.phone || '');
    setWeight(String(editingOrder.weight ?? ''));
    setServiceId(editingOrder.serviceId || serviceOptions[0].id);
    const parsedReceived = editingOrder.receivedAt
      ? new Date(editingOrder.receivedAt)
      : editingOrder.createdAt
        ? new Date(editingOrder.createdAt)
        : new Date();
    setReceivedDate(parsedReceived);
    setEstimatedDateManual(editingOrder.estimatedAt ? new Date(editingOrder.estimatedAt) : null);
  }, [editingOrder]);

  const pricePerKg = Number(rates?.[serviceId]) || 0;
  const weightKg = parseWeightKgInput(weight);
  const totalPrice = (Number.isFinite(weightKg) ? weightKg : 0) * pricePerKg;

  const estimatedDate = estimatedDateManual;

  const handleDateChange = (type) => (event, selectedDate) => {
    if (type === 'received') {
      setShowReceivedPicker(Platform.OS === 'ios');
      if (selectedDate) {
        setReceivedDate(selectedDate);
      }
      return;
    }

    setShowEstimatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setEstimatedDateManual(selectedDate);
    }
  };

  const handleSave = () => {
    const cleanName = customerName.trim();
    const cleanPhone = phone.trim();
    const cleanWeight = parseWeightKgInput(weight);

    const missing = [];
    if (!cleanName) missing.push('Nama Pelanggan');
    if (!cleanPhone) missing.push('Nomor HP');
    if (!Number.isFinite(cleanWeight) || cleanWeight <= 0) missing.push('Berat (kg)');
    if (!estimatedDateManual) missing.push('Estimasi Selesai');

    if (missing.length > 0) {
      Alert.alert('Form belum lengkap', `Mohon isi: ${missing.join(', ')}`);
      return;
    }

    const receivedStart = new Date(receivedDate);
    receivedStart.setHours(0, 0, 0, 0);
    const estimateStart = new Date(estimatedDateManual);
    estimateStart.setHours(0, 0, 0, 0);
    if (estimateStart < receivedStart) {
      Alert.alert('Tanggal tidak valid', 'Estimasi selesai tidak boleh sebelum tanggal diterima.');
      return;
    }

    const createdAt = editingOrder?.createdAt || Date.now();
    const orderPayload = {
      customerName: cleanName,
      phone: cleanPhone,
      serviceId,
      serviceName: selectedService.label,
      weight: cleanWeight,
      receivedDate: formatDate(receivedDate),
      receivedAt: receivedDate.getTime(),
      estimatedDate: formatDate(estimatedDateManual),
      estimatedAt: estimatedDateManual.getTime(),
      totalPrice: cleanWeight * pricePerKg,
      createdAt,
    };

    if (isEditMode) {
      updateOrder(editingOrder.id, orderPayload);
    } else {
      addOrder({
        id: `VW-${Date.now()}`,
        ...orderPayload,
        isDone: false,
        completedAt: null,
      });
    }
    navigation.goBack();
  };

  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.header}>
        <Pressable
          android_ripple={{ color: '#e5e7eb', borderless: true }}
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </Pressable>
        <Teks style={styles.title}>{isEditMode ? 'Edit Pesanan' : 'Tambah Pesanan'}</Teks>
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <KolomInput
          label="Nama Pelanggan"
          value={customerName}
          onChangeText={setCustomerName}
          placeholder="Masukkan nama pelanggan"
        />
        <KolomInput
          label="Nomor HP"
          value={phone}
          onChangeText={setPhone}
          placeholder="08xxxxxxxxxx"
          keyboardType="phone-pad"
        />

        <Teks style={styles.sectionLabel}>Jenis Layanan</Teks>
        {serviceOptions.map((service) => {
          const active = service.id === serviceId;
          const optionPrice = Number(rates?.[service.id]) || 0;
          return (
            <Pressable
              key={service.id}
              android_ripple={{ color: '#f3f4f6' }}
              onPress={() => setServiceId(service.id)}
              style={({ pressed }) => [
                styles.serviceItem,
                active && styles.serviceItemActive,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.serviceRow}>
                <View style={styles.serviceMain}>
                  <Teks style={[styles.serviceName, active && styles.serviceNameActive]}>
                    {service.label}
                  </Teks>
                  <Teks style={[styles.servicePrice, active && styles.serviceSubActive]}>
                    {formatRupiah(optionPrice)}/kg
                  </Teks>
                </View>
                <View style={[styles.radio, active && styles.radioActive]}>
                  {active ? <Ionicons name="checkmark" size={14} color="#FFFFFF" /> : null}
                </View>
              </View>
            </Pressable>
          );
        })}

        <KolomInput
          label="Berat (kg)"
          value={weight}
          onChangeText={setWeight}
          placeholder="Contoh: 3,5 atau 3.5"
          keyboardType="decimal-pad"
        />

        <View style={styles.totalCard}>
          <Teks style={styles.totalLabel}>Total Harga</Teks>
          <Teks style={styles.totalValue}>{formatRupiah(totalPrice)}</Teks>
        </View>

        <Teks style={styles.sectionLabel}>Tanggal Diterima</Teks>
        <Pressable
          android_ripple={{ color: '#f3f4f6' }}
          style={({ pressed }) => [styles.dateButton, pressed && styles.pressed]}
          onPress={() => setShowReceivedPicker((prev) => !prev)}
        >
          <Teks>{formatDate(receivedDate)}</Teks>
        </Pressable>
        {showReceivedPicker && (
          <DateTimePicker
            value={receivedDate}
            mode="date"
            display="default"
            onChange={handleDateChange('received')}
          />
        )}

        <Teks style={styles.sectionLabel}>Estimasi Selesai</Teks>
        <Pressable
          android_ripple={{ color: '#f3f4f6' }}
          style={({ pressed }) => [styles.dateButton, pressed && styles.pressed]}
          onPress={() => setShowEstimatePicker((prev) => !prev)}
        >
          <Teks>{estimatedDate ? formatDate(estimatedDate) : 'Pilih tanggal estimasi'}</Teks>
        </Pressable>
        {showEstimatePicker && (
          <DateTimePicker
            value={estimatedDateManual || receivedDate}
            mode="date"
            display="default"
            minimumDate={receivedDate}
            onChange={handleDateChange('estimate')}
          />
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Pressable
          android_ripple={{ color: '#dc2626' }}
          style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}
          onPress={handleSave}
        >
          <Teks style={styles.saveText}>
            {isEditMode ? 'Simpan Perubahan' : 'Simpan Pesanan'}
          </Teks>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 10,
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
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  contentContainer: {
    paddingBottom: 16,
  },
  sectionLabel: {
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 8,
    marginTop: 4,
    fontSize: 14,
  },
  serviceItem: {
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
  },
  serviceItemActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  serviceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  serviceMain: {
    flex: 1,
    paddingRight: 10,
  },
  serviceName: {
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 2,
  },
  servicePrice: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  serviceNameActive: {
    color: '#FFFFFF',
  },
  serviceSubActive: {
    color: '#FFFFFF',
    opacity: 0.9,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: colors.borderTint,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  radioActive: {
    borderColor: '#FFFFFF',
    backgroundColor: 'rgba(255,255,255,0.28)',
  },
  totalCard: {
    backgroundColor: colors.bgTint,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 12,
  },
  totalLabel: {
    color: colors.textSecondary,
    marginBottom: 4,
  },
  totalValue: {
    color: colors.primary,
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
  },
  dateButton: {
    borderWidth: 1,
    borderColor: colors.borderTint,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  footer: {
    paddingHorizontal: 16,
    paddingBottom: 18,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.borderTint,
    backgroundColor: '#FFFFFF',
  },
  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  saveText: {
    color: '#FFFFFF',
    fontFamily: 'Inter_600SemiBold',
  },
  pressed: {
    opacity: 0.85,
  },
});