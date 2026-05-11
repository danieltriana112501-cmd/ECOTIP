/**
 * @file EducationScreen.tsx
 * @description Pantalla principal del módulo educativo de Ecotip.
 *              Muestra las 6 categorías de residuos con tarjetas interactivas.
 *              Al seleccionar una categoría, navega al detalle del contenido.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useStore } from '../../store/useStore';
import { Colors, CategoryColors } from '../../theme/colors';
import { EDUCATIONAL_CONTENT } from '../../data/mockData';
import type { RootStackParamList } from '../../navigation/AppNavigator';
import type { WasteCategory } from '../../data/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

/** Información visual de cada categoría de residuos */
const CATEGORIES = [
  { id: 'paper',      label: 'Papel y Cartón',  emoji: '📄', desc: 'Periódicos, cajas, revistas', color: Colors.paper },
  { id: 'plastic',    label: 'Plástico',         emoji: '♻️', desc: 'Botellas, envases, PET',      color: Colors.plastic },
  { id: 'glass',      label: 'Vidrio',           emoji: '🫙', desc: 'Botellas, frascos, envases',  color: Colors.glass },
  { id: 'organic',    label: 'Orgánicos',        emoji: '🌱', desc: 'Cáscaras, restos de comida',  color: Colors.organic },
  { id: 'electronic', label: 'Electrónicos',     emoji: '📱', desc: 'Celulares, pilas, cables',    color: Colors.electronic },
  { id: 'metal',      label: 'Metales',          emoji: '🥫', desc: 'Latas, aluminio, tapas',      color: Colors.metal },
];

export default function EducationScreen() {
  const navigation = useNavigation<Nav>();
  const completedEducation = useStore(s => s.completedEducation);

  /**
   * Navega a la pantalla de detalle del primer artículo de la categoría seleccionada.
   * @param categoryId - ID de la categoría de residuo
   */
  const seleccionarCategoria = (categoryId: WasteCategory) => {
    const contenido = EDUCATIONAL_CONTENT.find(c => c.category === categoryId);
    if (contenido) {
      navigation.navigate('EducationDetail', { contentId: contenido.id });
    }
  };

  /** Cuenta cuántos artículos de una categoría han sido leídos */
  const contarLeidos = (categoryId: string) => {
    return EDUCATIONAL_CONTENT
      .filter(c => c.category === categoryId && completedEducation.includes(c.id))
      .length;
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.header}>
        <View style={styles.emojiBubble}>
          <Text style={styles.headerEmoji}>📚</Text>
        </View>
        <Text style={styles.headerTitle}>Aprende a Reciclar</Text>
        <Text style={styles.headerSub}>Descubre cómo clasificar cada tipo de residuo</Text>
        <View style={styles.progressBadge}>
          <Text style={styles.progressText}>{completedEducation.length}/{EDUCATIONAL_CONTENT.length} completados</Text>
        </View>
      </LinearGradient>

      {/* Grid de categorías */}
      <FlatList
        data={CATEGORIES}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        keyExtractor={item => item.id}
        renderItem={({ item }) => {
          const leidos = contarLeidos(item.id);
          return (
            <TouchableOpacity
              style={styles.categoryCard}
              onPress={() => seleccionarCategoria(item.id as WasteCategory)}
              activeOpacity={0.85}
            >
              <LinearGradient colors={[item.color, item.color + 'AA']} style={styles.categoryGradient}>
                <Text style={styles.categoryEmoji}>{item.emoji}</Text>
              </LinearGradient>
              <View style={styles.categoryInfo}>
                <Text style={styles.categoryLabel}>{item.label}</Text>
                <Text style={styles.categoryDesc}>{item.desc}</Text>
                {leidos > 0 && (
                  <View style={styles.readBadge}>
                    <Text style={styles.readBadgeText}>✓ Leído</Text>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { paddingTop: 20, paddingBottom: 24, paddingHorizontal: 20, alignItems: 'center' },
  emojiBubble: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.22)', justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  headerEmoji: { fontSize: 38 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4, textAlign: 'center' },
  progressBadge: { marginTop: 12, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 6 },
  progressText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  grid: { padding: 16, paddingBottom: 32 },
  row: { justifyContent: 'space-between', marginBottom: 12 },
  categoryCard: { width: '48%', backgroundColor: Colors.surface, borderRadius: 18, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3 },
  categoryGradient: { height: 100, justifyContent: 'center', alignItems: 'center' },
  categoryEmoji: { fontSize: 44 },
  categoryInfo: { padding: 12 },
  categoryLabel: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  categoryDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  readBadge: { marginTop: 6, backgroundColor: Colors.primary + '20', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3, alignSelf: 'flex-start' },
  readBadgeText: { fontSize: 11, color: Colors.primary, fontWeight: '600' },
});
