/**
 * @file OnboardingScreen.tsx
 * @description Pantalla de bienvenida con 3 slides informativos sobre Ecotip.
 *              Usa ScrollView con scrollTo() para navegación compatible con web y móvil.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React, { useRef, useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../navigation/AppNavigator';
import { useStore } from '../../store/useStore';
import { Colors } from '../../theme/colors';

type Props = { navigation: NativeStackNavigationProp<AuthStackParamList, 'Onboarding'> };

/** Contenido de cada slide del onboarding */
const SLIDES = [
  {
    id: '1',
    emoji: '♻️',
    title: '¡Bienvenido a Ecotip!',
    description: 'Tu guía para reciclar mejor en Fusagasugá. Aprende cómo clasificar tus residuos y contribuye al medio ambiente de tu ciudad.',
    gradient: [Colors.primary, Colors.primaryLight] as [string, string],
  },
  {
    id: '2',
    emoji: '🗺️',
    title: 'Encuentra puntos de reciclaje',
    description: 'Usa el mapa para localizar los puntos de recolección más cercanos a ti en Fusagasugá, con horarios y categorías de residuos.',
    gradient: ['#0D9488', '#14B8A6'] as [string, string],
  },
  {
    id: '3',
    emoji: '🏆',
    title: 'Gana puntos y badges',
    description: 'Completa retos ecológicos, aprende con nuestro contenido educativo y compite con la comunidad. ¡El planeta te lo agradece!',
    gradient: [Colors.secondary, Colors.secondaryLight] as [string, string],
  },
];

export default function OnboardingScreen({ navigation }: Props) {
  const [slideActual, setSlideActual] = useState(0);
  const scrollRef = useRef<ScrollView>(null);
  const setOnboardingComplete = useStore(s => s.setOnboardingComplete);
  const { width, height } = useWindowDimensions();

  /** Avanza al siguiente slide o termina el onboarding */
  const siguienteSlide = () => {
    if (slideActual < SLIDES.length - 1) {
      const nextIndex = slideActual + 1;
      // scrollTo funciona tanto en web como en móvil
      scrollRef.current?.scrollTo({ x: width * nextIndex, animated: true });
      setSlideActual(nextIndex);
    } else {
      setOnboardingComplete();
      navigation.replace('Login');
    }
  };

  const irASlide = (index: number) => {
    scrollRef.current?.scrollTo({ x: width * index, animated: true });
    setSlideActual(index);
  };

  const omitir = () => {
    setOnboardingComplete();
    navigation.replace('Login');
  };

  return (
    <View style={styles.container}>
      {/* Slides con ScrollView (compatible web + móvil) */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        style={{ flex: 1 }}
        onMomentumScrollEnd={e => {
          const index = Math.round(e.nativeEvent.contentOffset.x / width);
          setSlideActual(index);
        }}
      >
        {SLIDES.map(item => (
          <LinearGradient
            key={item.id}
            colors={item.gradient}
            style={[styles.slide, { width, minHeight: height * 0.72 }]}
          >
            <View style={styles.emojiBubble}>
              <Text style={styles.emoji}>{item.emoji}</Text>
            </View>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.description}>{item.description}</Text>
          </LinearGradient>
        ))}
      </ScrollView>

      {/* Indicadores de slide (puntos) */}
      <View style={styles.dotsContainer}>
        {SLIDES.map((_, i) => (
          <TouchableOpacity key={i} onPress={() => irASlide(i)}>
            <View style={[styles.dot, i === slideActual && styles.dotActive]} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Botones de navegación */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity onPress={omitir} style={styles.skipButton}>
          <Text style={styles.skipText}>Omitir</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={siguienteSlide} style={styles.nextButton}>
          <LinearGradient
            colors={[Colors.primary, Colors.primaryLight]}
            style={styles.nextGradient}
          >
            <Text style={styles.nextText}>
              {slideActual === SLIDES.length - 1 ? '¡Empezar! 🚀' : 'Siguiente →'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  slide: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  emojiBubble: { width: 110, height: 110, borderRadius: 55, backgroundColor: 'rgba(255,255,255,0.22)', justifyContent: 'center', alignItems: 'center', marginBottom: 28 },
  emoji: { fontSize: 60 },
  title: { fontSize: 28, fontWeight: '800', color: '#fff', textAlign: 'center', marginBottom: 16 },
  description: { fontSize: 16, color: 'rgba(255,255,255,0.9)', textAlign: 'center', lineHeight: 26 },
  dotsContainer: { flexDirection: 'row', justifyContent: 'center', paddingVertical: 20, backgroundColor: Colors.background, gap: 8 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.border },
  dotActive: { backgroundColor: Colors.primary, width: 28, borderRadius: 4 },
  buttonsContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 24, paddingBottom: 44, backgroundColor: Colors.background },
  skipButton: { padding: 14 },
  skipText: { color: Colors.textSecondary, fontSize: 16, fontWeight: '600' },
  nextButton: { borderRadius: 25, overflow: 'hidden' },
  nextGradient: { paddingHorizontal: 32, paddingVertical: 16 },
  nextText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
