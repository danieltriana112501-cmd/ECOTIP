/**
 * @file EducationDetailScreen.tsx
 * @description Pantalla de detalle de un artículo educativo de Ecotip.
 *              Muestra el contenido completo del artículo con tips prácticos.
 *              Al finalizar la lectura, otorga puntos al usuario.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { useStore } from '../../store/useStore';
import { Colors, CategoryColors } from '../../theme/colors';
import { EDUCATIONAL_CONTENT } from '../../data/mockData';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Route = RouteProp<RootStackParamList, 'EducationDetail'>;

const DIFFICULTY_LABEL = { beginner: 'Básico', intermediate: 'Intermedio', advanced: 'Avanzado' };
const DIFFICULTY_COLOR = { beginner: Colors.success, intermediate: Colors.warning, advanced: Colors.error };

export default function EducationDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute<Route>();
  const { contentId } = route.params;

  const completeEducation = useStore(s => s.completeEducation);
  const completedEducation = useStore(s => s.completedEducation);

  const contenido = EDUCATIONAL_CONTENT.find(c => c.id === contentId);
  const yaLeido = completedEducation.includes(contentId);
  const [marcandoLeido, setMarcandoLeido] = useState(false);

  if (!contenido) return null;

  const colorCategoria = CategoryColors[contenido.category] ?? Colors.primary;

  /** Marca el artículo como leído y otorga puntos al usuario */
  const marcarComoLeido = async () => {
    if (yaLeido) return;
    setMarcandoLeido(true);
    await new Promise(r => setTimeout(r, 500));
    completeEducation(contentId, contenido.pointsReward);
    setMarcandoLeido(false);
    Alert.alert(
      '¡Excelente! 🎉',
      `Ganaste ${contenido.pointsReward} puntos por leer este artículo.`,
      [{ text: 'Ver más', onPress: () => navigation.goBack() }]
    );
  };

  /** Renderiza el contenido del artículo procesando markdown básico en negrita */
  const renderContenido = (texto: string) => {
    return texto.split('\n').map((linea, i) => {
      const esTitulo = linea.startsWith('**') && linea.endsWith('**');
      const textoLimpio = linea.replace(/\*\*/g, '');
      return (
        <Text key={i} style={esTitulo ? styles.contenidoTitulo : styles.contenidoTexto}>
          {textoLimpio}
        </Text>
      );
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header con color de categoría */}
        <LinearGradient colors={[colorCategoria, colorCategoria + 'BB']} style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>← Volver</Text>
          </TouchableOpacity>
          <Text style={styles.emoji}>{contenido.thumbnailEmoji}</Text>
          <Text style={styles.title}>{contenido.title}</Text>

          <View style={styles.metaRow}>
            <View style={[styles.metaBadge, { backgroundColor: DIFFICULTY_COLOR[contenido.difficulty] + '30' }]}>
              <Text style={[styles.metaText, { color: DIFFICULTY_COLOR[contenido.difficulty] }]}>
                {DIFFICULTY_LABEL[contenido.difficulty]}
              </Text>
            </View>
            <Text style={styles.metaWhite}>📖 {contenido.readTimeMinutes} min lectura</Text>
            <Text style={styles.metaWhite}>+{contenido.pointsReward} pts</Text>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          {/* Contenido del artículo */}
          <View style={styles.contentCard}>
            {renderContenido(contenido.content)}
          </View>

          {/* Tips prácticos */}
          {contenido.tips && contenido.tips.length > 0 && (
            <View style={styles.tipsCard}>
              <Text style={styles.tipsTitle}>💡 Tips prácticos</Text>
              {contenido.tips.map((tip, i) => (
                <View key={i} style={styles.tipItem}>
                  <Text style={styles.tipBullet}>✓</Text>
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Tags */}
          <View style={styles.tagsRow}>
            {contenido.tags.map(tag => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>#{tag}</Text>
              </View>
            ))}
          </View>

          {/* Botón de completar */}
          <TouchableOpacity
            style={[styles.completeButton, yaLeido && styles.completedButton]}
            onPress={marcarComoLeido}
            disabled={yaLeido || marcandoLeido}
          >
            <LinearGradient
              colors={yaLeido ? [Colors.success, Colors.success] : [colorCategoria, colorCategoria + 'CC']}
              style={styles.completeGradient}
            >
              <Text style={styles.completeText}>
                {yaLeido ? '✓ Artículo completado' : marcandoLeido ? 'Guardando...' : `Marcar como leído (+${contenido.pointsReward} pts)`}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: 24, paddingTop: 16, paddingBottom: 40 },
  backBtn: { marginBottom: 16 },
  backText: { color: 'rgba(255,255,255,0.9)', fontSize: 16 },
  emoji: { fontSize: 56, textAlign: 'center', marginBottom: 12 },
  title: { fontSize: 22, fontWeight: '800', color: '#fff', textAlign: 'center', lineHeight: 28 },
  metaRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10, marginTop: 12, flexWrap: 'wrap' },
  metaBadge: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  metaText: { fontSize: 12, fontWeight: '700' },
  metaWhite: { color: 'rgba(255,255,255,0.9)', fontSize: 13 },
  body: { padding: 20, marginTop: -20 },
  contentCard: { backgroundColor: Colors.surface, borderRadius: 18, padding: 20, marginBottom: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
  contenidoTitulo: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginTop: 12, marginBottom: 4 },
  contenidoTexto: { fontSize: 15, color: Colors.textSecondary, lineHeight: 22, marginBottom: 4 },
  tipsCard: { backgroundColor: '#E8F5E9', borderRadius: 18, padding: 20, marginBottom: 16, borderLeftWidth: 4, borderLeftColor: Colors.primary },
  tipsTitle: { fontSize: 16, fontWeight: '700', color: Colors.primaryDark, marginBottom: 12 },
  tipItem: { flexDirection: 'row', marginBottom: 8, alignItems: 'flex-start' },
  tipBullet: { fontSize: 14, color: Colors.primary, fontWeight: '700', marginRight: 8, marginTop: 2 },
  tipText: { flex: 1, fontSize: 14, color: Colors.textSecondary, lineHeight: 20 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 20 },
  tag: { backgroundColor: Colors.border, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  tagText: { fontSize: 12, color: Colors.textSecondary },
  completeButton: { borderRadius: 14, overflow: 'hidden', marginBottom: 32 },
  completedButton: { opacity: 0.8 },
  completeGradient: { paddingVertical: 16, alignItems: 'center' },
  completeText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
