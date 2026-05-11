/**
 * @file MapScreen.web.tsx
 * @description Versión web de la pantalla de mapa. Muestra los puntos de reciclaje
 *              de Fusagasugá como lista interactiva con detalles expandibles y
 *              enlace a Google Maps. Se usa automáticamente en web en lugar de
 *              MapScreen.tsx (que usa react-native-maps, solo funciona en móvil).
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  SafeAreaView, ScrollView, Linking
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, CategoryColors } from '../../theme/colors';
import { RECYCLING_POINTS } from '../../data/mockData';
import type { RecyclingPoint } from '../../data/types';

const CATEGORY_EMOJI: Record<string, string> = {
  paper: '📄', plastic: '♻️', glass: '🫙',
  organic: '🌱', electronic: '📱', metal: '🥫',
};

/** Abre el punto en Google Maps en una nueva pestaña */
const abrirEnGoogleMaps = (punto: RecyclingPoint) => {
  const url = `https://www.google.com/maps/search/?api=1&query=${punto.latitude},${punto.longitude}`;
  Linking.openURL(url);
};

export default function MapScreen() {
  const [puntoSeleccionado, setPuntoSeleccionado] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.header}>
        <View style={styles.emojiBubble}>
          <Text style={styles.headerEmoji}>🗺️</Text>
        </View>
        <Text style={styles.headerTitle}>Puntos de Reciclaje</Text>
        <Text style={styles.headerSub}>Fusagasugá, Cundinamarca</Text>
        <View style={styles.countBadge}>
          <Text style={styles.countText}>📍 {RECYCLING_POINTS.length} puntos registrados</Text>
        </View>
      </LinearGradient>

      {/* Nota informativa sobre el mapa */}
      <View style={styles.webNote}>
        <Text style={styles.webNoteText}>
          📱 En la app móvil verás el mapa interactivo con GPS · En web se muestra la lista
        </Text>
      </View>

      {/* Lista de puntos */}
      <ScrollView contentContainerStyle={styles.listContent}>
        {RECYCLING_POINTS.map(punto => {
          const expandido = puntoSeleccionado === punto.id;
          return (
            <TouchableOpacity
              key={punto.id}
              style={[styles.card, expandido && styles.cardExpanded]}
              onPress={() => setPuntoSeleccionado(expandido ? null : punto.id)}
              activeOpacity={0.85}
            >
              {/* Cabecera del punto */}
              <View style={styles.cardHeader}>
                <View style={styles.iconCircle}>
                  <Text style={styles.iconEmoji}>♻️</Text>
                </View>
                <View style={styles.cardInfo}>
                  <View style={styles.titleRow}>
                    <Text style={styles.cardName}>{punto.name}</Text>
                    {punto.verified && (
                      <View style={styles.verifiedBadge}>
                        <Text style={styles.verifiedText}>✓ Verificado</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.cardAddress}>📍 {punto.address}</Text>
                </View>
                <Text style={styles.expandIcon}>{expandido ? '▲' : '▼'}</Text>
              </View>

              {/* Categorías de residuos */}
              <View style={styles.categoriesRow}>
                {punto.categories.map(cat => (
                  <View
                    key={cat}
                    style={[styles.categoryChip, { backgroundColor: (CategoryColors[cat] ?? Colors.primary) + '25' }]}
                  >
                    <Text style={styles.categoryChipText}>{CATEGORY_EMOJI[cat] ?? '♻️'} {cat}</Text>
                  </View>
                ))}
              </View>

              {/* Detalle expandido */}
              {expandido && (
                <View style={styles.expandedSection}>
                  {punto.description && (
                    <Text style={styles.description}>{punto.description}</Text>
                  )}

                  <View style={styles.scheduleBox}>
                    <Text style={styles.scheduleTitle}>🕐 Horario de atención</Text>
                    <Text style={styles.scheduleDays}>{punto.schedule.days.join(' · ')}</Text>
                    <Text style={styles.scheduleHours}>
                      {punto.schedule.openTime} – {punto.schedule.closeTime}
                    </Text>
                  </View>

                  {punto.phone && (
                    <Text style={styles.phone}>📞 {punto.phone}</Text>
                  )}

                  {/* Coordenadas */}
                  <Text style={styles.coords}>
                    🌐 {punto.latitude.toFixed(4)}, {punto.longitude.toFixed(4)}
                  </Text>

                  {/* Botón Google Maps */}
                  <TouchableOpacity
                    style={styles.mapsBtn}
                    onPress={() => abrirEnGoogleMaps(punto)}
                  >
                    <LinearGradient
                      colors={[Colors.primary, Colors.primaryLight]}
                      style={styles.mapsBtnGradient}
                    >
                      <Text style={styles.mapsBtnText}>🗺️ Ver en Google Maps</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: 24, paddingTop: 16, paddingBottom: 28, alignItems: 'center' },
  emojiBubble: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.22)', justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  headerEmoji: { fontSize: 38 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4 },
  countBadge: { marginTop: 12, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 6 },
  countText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  webNote: { backgroundColor: Colors.info + '15', margin: 12, borderRadius: 10, padding: 10 },
  webNoteText: { fontSize: 12, color: Colors.info, textAlign: 'center' },
  listContent: { padding: 16, paddingBottom: 32 },
  card: { backgroundColor: Colors.surface, borderRadius: 18, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3 },
  cardExpanded: { borderWidth: 2, borderColor: Colors.primary },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 },
  iconCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.primary + '20', justifyContent: 'center', alignItems: 'center' },
  iconEmoji: { fontSize: 26 },
  cardInfo: { flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 },
  cardName: { fontSize: 15, fontWeight: '800', color: Colors.textPrimary, flex: 1 },
  verifiedBadge: { backgroundColor: Colors.success + '20', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  verifiedText: { fontSize: 11, color: Colors.success, fontWeight: '700' },
  cardAddress: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  expandIcon: { fontSize: 14, color: Colors.textMuted, paddingLeft: 8 },
  categoriesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 2 },
  categoryChip: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  categoryChipText: { fontSize: 12, color: Colors.textPrimary },
  expandedSection: { borderTopWidth: 1, borderTopColor: Colors.border, marginTop: 12, paddingTop: 12 },
  description: { fontSize: 13, color: Colors.textSecondary, lineHeight: 18, marginBottom: 10 },
  scheduleBox: { backgroundColor: Colors.background, borderRadius: 12, padding: 12, marginBottom: 10 },
  scheduleTitle: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary, marginBottom: 4 },
  scheduleDays: { fontSize: 13, color: Colors.textSecondary },
  scheduleHours: { fontSize: 15, fontWeight: '700', color: Colors.primary, marginTop: 2 },
  phone: { fontSize: 13, color: Colors.primary, fontWeight: '600', marginBottom: 8 },
  coords: { fontSize: 12, color: Colors.textMuted, marginBottom: 12 },
  mapsBtn: { borderRadius: 12, overflow: 'hidden' },
  mapsBtnGradient: { paddingVertical: 12, alignItems: 'center' },
  mapsBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
});
