/**
 * @file ScanResultScreen.tsx
 * @description Pantalla de resultado del escaneo IA de Ecotip.
 *              Muestra la clasificación del residuo, consejos de reciclaje y el color
 *              del contenedor donde debe depositarse según estándares colombianos.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { Colors, CategoryColors, ContainerColors } from '../../theme/colors';
import type { RootStackParamList } from '../../navigation/AppNavigator';
import type { ScanResult } from '../../data/types';

type Route = RouteProp<RootStackParamList, 'ScanResult'>;

const CATEGORY_LABEL: Record<string, string> = {
  paper: 'Papel / Cartón', plastic: 'Plástico', glass: 'Vidrio',
  organic: 'Orgánico', electronic: 'Electrónico', metal: 'Metal',
  mixed: 'Residuo Mixto', unknown: 'No identificado',
};

const CATEGORY_EMOJI: Record<string, string> = {
  paper: '📄', plastic: '♻️', glass: '🫙', organic: '🌱',
  electronic: '📱', metal: '🥫', mixed: '🗑️', unknown: '❓',
};

export default function ScanResultScreen() {
  const navigation = useNavigation();
  const route = useRoute<Route>();
  const result = route.params.result as ScanResult;

  const colorCategoria = CategoryColors[result.category] ?? Colors.primary;
  const colorContenedor = ContainerColors[result.containerColor] ?? Colors.primary;
  const confianzaPorcentaje = Math.round(result.confidence * 100);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header con resultado */}
        <LinearGradient colors={[colorCategoria, colorCategoria + 'BB']} style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>← Nuevo escaneo</Text>
          </TouchableOpacity>

          <Text style={styles.resultEmoji}>{CATEGORY_EMOJI[result.category]}</Text>
          <Text style={styles.itemName}>{result.itemName}</Text>
          <Text style={styles.categoryLabel}>{CATEGORY_LABEL[result.category]}</Text>

          {/* Barra de confianza */}
          <View style={styles.confidenceContainer}>
            <Text style={styles.confidenceLabel}>Confianza de la IA: {confianzaPorcentaje}%</Text>
            <View style={styles.confidenceBar}>
              <View style={[styles.confidenceFill, { width: `${confianzaPorcentaje}%` }]} />
            </View>
          </View>

          {/* Badge de reciclable */}
          <View style={[styles.recyclableBadge, { backgroundColor: result.recyclable ? '#E8F5E9' : '#FFEBEE' }]}>
            <Text style={[styles.recyclableText, { color: result.recyclable ? Colors.success : Colors.error }]}>
              {result.recyclable ? '✅ Reciclable' : '❌ No reciclable fácilmente'}
            </Text>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          {/* Dónde va este residuo */}
          <View style={styles.containerCard}>
            <Text style={styles.containerTitle}>¿Dónde va este residuo?</Text>
            <View style={styles.containerRow}>
              <View style={[styles.containerColorDot, { backgroundColor: colorContenedor }]} />
              <View>
                <Text style={styles.containerColorName}>Contenedor {result.containerColor.toUpperCase()}</Text>
                <Text style={styles.containerColorDesc}>Deposita este residuo aquí</Text>
              </View>
            </View>
          </View>

          {/* Explicación */}
          <View style={styles.explanationCard}>
            <Text style={styles.cardTitle}>💡 ¿Por qué va aquí?</Text>
            <Text style={styles.explanationText}>{result.explanation}</Text>
          </View>

          {/* Tips de reciclaje */}
          <View style={styles.tipsCard}>
            <Text style={styles.cardTitle}>📋 Cómo manejarlo</Text>
            {result.tips.map((tip, i) => (
              <View key={i} style={styles.tipItem}>
                <Text style={styles.tipNumber}>{i + 1}</Text>
                <Text style={styles.tipText}>{tip}</Text>
              </View>
            ))}
          </View>

          {/* Botones de acción */}
          <TouchableOpacity
            style={styles.mapBtn}
            onPress={() => navigation.navigate('Mapa' as any)}
          >
            <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.mapBtnGradient}>
              <Text style={styles.mapBtnText}>🗺️ Ver puntos de reciclaje cercanos</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.scanAgainBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.scanAgainText}>📷 Escanear otro objeto</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: 24, paddingTop: 16, paddingBottom: 36, alignItems: 'center' },
  backBtn: { alignSelf: 'flex-start', marginBottom: 16 },
  backText: { color: 'rgba(255,255,255,0.9)', fontSize: 16 },
  resultEmoji: { fontSize: 72, marginBottom: 12 },
  itemName: { fontSize: 26, fontWeight: '800', color: '#fff', textAlign: 'center' },
  categoryLabel: { fontSize: 16, color: 'rgba(255,255,255,0.85)', marginTop: 4, marginBottom: 16 },
  confidenceContainer: { width: '100%', marginBottom: 16 },
  confidenceLabel: { color: 'rgba(255,255,255,0.9)', fontSize: 13, marginBottom: 6, textAlign: 'center' },
  confidenceBar: { height: 8, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 4, overflow: 'hidden' },
  confidenceFill: { height: '100%', backgroundColor: '#fff', borderRadius: 4 },
  recyclableBadge: { borderRadius: 20, paddingHorizontal: 20, paddingVertical: 8 },
  recyclableText: { fontSize: 14, fontWeight: '700' },
  body: { padding: 20 },
  containerCard: { backgroundColor: Colors.surface, borderRadius: 18, padding: 20, marginBottom: 14, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3 },
  containerTitle: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary, marginBottom: 14 },
  containerRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  containerColorDot: { width: 56, height: 56, borderRadius: 28 },
  containerColorName: { fontSize: 16, fontWeight: '800', color: Colors.textPrimary },
  containerColorDesc: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  explanationCard: { backgroundColor: Colors.primary + '10', borderRadius: 18, padding: 20, marginBottom: 14, borderLeftWidth: 4, borderLeftColor: Colors.primary },
  cardTitle: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary, marginBottom: 10 },
  explanationText: { fontSize: 14, color: Colors.textSecondary, lineHeight: 20 },
  tipsCard: { backgroundColor: Colors.surface, borderRadius: 18, padding: 20, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  tipItem: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  tipNumber: { width: 24, height: 24, borderRadius: 12, backgroundColor: Colors.primary, color: '#fff', textAlign: 'center', lineHeight: 24, fontSize: 12, fontWeight: '700', marginRight: 10 },
  tipText: { flex: 1, fontSize: 14, color: Colors.textSecondary, lineHeight: 20 },
  mapBtn: { borderRadius: 14, overflow: 'hidden', marginBottom: 12 },
  mapBtnGradient: { paddingVertical: 16, alignItems: 'center' },
  mapBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  scanAgainBtn: { borderRadius: 14, borderWidth: 2, borderColor: Colors.primary, paddingVertical: 14, alignItems: 'center', marginBottom: 32 },
  scanAgainText: { color: Colors.primary, fontSize: 16, fontWeight: '700' },
});
