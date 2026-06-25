import React, { useEffect, useRef } from 'react';
import { Animated, Easing, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Teks from '../components/Teks';
import { colors } from '../theme/warna';

export default function LayarSplash({ navigation }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(18)).current;

  useEffect(() => {
    const intro = Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 700,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]);
    intro.start();

    const timeout = setTimeout(() => {
      navigation.navigate('Main');
    }, 2500);

    return () => {
      intro.stop();
      clearTimeout(timeout);
    };
  }, [navigation, opacity, translateY]);

  return (
    <SafeAreaView edges={['top']} style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          {
            opacity,
            transform: [{ translateY }],
          },
        ]}
      >
        <Teks style={styles.title}>Viwash</Teks>
        <Teks style={styles.subtitle}>Manajemen Laundry</Teks>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontFamily: 'Inter_700Bold',
    fontSize: 32,
    marginBottom: 4,
  },
  subtitle: {
    color: '#FFFFFF',
    opacity: 0.8,
    fontSize: 14,
  },
});
