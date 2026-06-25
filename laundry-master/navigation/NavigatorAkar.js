import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import LayarBeranda from '../screens/LayarBeranda';
import LayarPesanan from '../screens/LayarPesanan';
import LayarTarifLayanan from '../screens/LayarTarifLayanan';
import LayarLaporan from '../screens/LayarLaporan';
import LayarSplash from '../screens/LayarSplash';
import LayarTambahPesanan from '../screens/LayarTambahPesanan';
import LayarStrukPesanan from '../screens/LayarStrukPesanan';
import { colors } from '../theme/warna';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      initialRouteName="Beranda"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          borderTopColor: 'transparent',
          elevation: 0,
          shadowColor: 'transparent',
          height: 54 + insets.bottom,
          paddingBottom: Math.max(insets.bottom, 8),
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontFamily: 'Inter_500Medium',
          fontSize: 11,
        },
        tabBarIcon: ({ color, size }) => {
          const iconMap = {
            Beranda: 'home',
            Pesanan: 'list',
            Tarif: 'pricetag',
            Laporan: 'stats-chart',
          };
          return <Ionicons name={iconMap[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Beranda" component={LayarBeranda} />
      <Tab.Screen name="Pesanan" component={LayarPesanan} />
      <Tab.Screen name="Tarif" component={LayarTarifLayanan} />
      <Tab.Screen name="Laporan" component={LayarLaporan} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Splash" component={LayarSplash} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen
          name="AddOrder"
          component={LayarTambahPesanan}
          options={{ presentation: 'modal' }}
        />
        <Stack.Screen
          name="OrderDetail"
          component={LayarStrukPesanan}
          options={{ presentation: 'modal' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
