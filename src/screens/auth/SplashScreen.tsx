/**
 * @file SplashScreen.tsx
 * @description Pantalla de inicio animada de Ecotip.
 *              Muestra el logo y nombre de la app mientras se carga el estado guardado.
 *              Navega automáticamente a Onboarding o Login según el estado del usuario.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../navigation/AppNavigator';
import { useStore } from '../../store/useStore';
import { Colors } from '../../theme/colors';

type Props = {
  navigation: NativeStackNavigationProp<AuthStackParamList, 'Splash'>;
};

export default function SplashScreen({ navigation }: Props) {
  const loadFromStorage = useStore(s => s.loadFromStorage);
  const hasCompletedOnboarding = useStore(s => s.hasCompletedOnboarding);

  // Animaciones de entrada
  const scaleAnim = useRef(new Animated.Value(0.3)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    // Iniciar animación del logo
    Animated.parallel([
      Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, damping: 10 }),
      Animated.timing(opacityAnim, { toValue: 1, duration: 600, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();

    // Cargar estado guardado y navegar
    const inicializar = async () => {
      await loadFromStorage();
      setTimeout(() => {
        navigation.replace(hasCompletedOnboarding ? 'Login' : 'Onboarding');
      }, 2200);
    };

    inicializar();
  }, []);

  return (
    <LinearGradient
      colors={[Colors.gradientStart, Colors.gradientEnd, '#A5D6A7']}
      style={styles.container}
    >
      <Animated.View style={[styles.logoContainer, {
        transform: [{ scale: scaleAnim }],
        opacity: opacityAnim,
      }]}>
        <Text style={styles.logoEmoji}>♻️</Text>
      </Animated.View>

      <Animated.View style={{ opacity: opacityAnim, transform: [{ translateY: slideAnim }] }}>
        <Text style={styles.title}>Ecotip</Text>
        <Text style={styles.subtitle}>Recicla · Aprende · Transforma</Text>
      </Animated.View>

      <Animated.View style={[styles.footer, { opacity: opacityAnim }]}>
        <Text style={styles.footerText}>Fusagasugá, Cundinamarca 🌍</Text>
        <Text style={styles.footerSub}>UNAD — Proyecto de Grado 2024</Text>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.25)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  logoEmoji: {
    fontSize: 64,
  },
  title: {
    fontSize: 48,
    fontWeight: '800',
    color: '#fff',
    textAlign: 'center',
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.85)',
    textAlign: 'center',
    marginTop: 8,
    letterSpacing: 1,
  },
  footer: {
    position: 'absolute',
    bottom: 48,
    alignItems: 'center',
  },
  footerText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 14,
    fontWeight: '600',
  },
  footerSub: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
    marginTop: 4,
  },
});
