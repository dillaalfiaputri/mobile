import 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';

import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';

import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';

import RootNavigator from './navigation/NavigatorAkar';
import { AppStoreProvider } from './store/AppStore';

import { initDB } from './database/db';

export default function App() {
  const [dbReady, setDbReady] = useState(false);
  
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

useEffect(() => {
  const setupDatabase = async () => {
    try {
      await initDB();
      console.log("Database siap digunakan");
    } catch (error) {
      console.log("Gagal membuat database:", error);
    }
  };

  setupDatabase();
}, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <AppStoreProvider>
        <RootNavigator />
      </AppStoreProvider>
    </SafeAreaProvider>
  );
}