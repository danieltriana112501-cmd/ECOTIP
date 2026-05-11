/**
 * @file MapScreen.tsx
 * @description Pantalla de mapa / puntos de reciclaje de Ecotip.
 *              En dispositivos móviles muestra un mapa interactivo con GPS real.
 *              En web muestra una lista de puntos de reciclaje con toda su información.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView,
  ScrollView, Alert, Platform, Linking
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { Colors, CategoryColors } from '../../theme/colors';
import { RECYCLING_POINTS } from '../../data/mockData';
import type { RecyclingPoint } from '../../data/types';

// Solo importar MapView en plataformas nativas (no web)
let MapView: any = null;
let Marker: any = null;
if (Platform.OS !== 'web') {
  const maps = require('react-native-maps');
  MapView = maps.default;
  Marker = maps.Marker;
}

/** Coordenadas del centro de Fusagasugá */
const FUSAGASUGA_CENTER = {
  latitude: 4.3372, longitude: -74.3643, latitudeDelta: 0.04, longitudeDelta: 0.04,
};

const CATEGORY_EMOJI: Record<string, string> = {
  paper: '📄', plastic: '♻️', glass: '🫙',
  organic: '🌱', electronic: '📱', metal: '🥫',
};

// ─── Componente de lista (funciona en web y nativo) ───────────────────────────
function MapList() {
  const [puntoSeleccionado, setPuntoSeleccionado] = useState<RecyclingPoint | null>(null);

  const abrirEnMaps = (punto: RecyclingPoint) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${punto.latitude},${punto.longitude}`;
    Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.header}>
        <Text style={styles.headerEmoji}>🗺️</Text>
        <Text style={styles.headerTitle}>Puntos de Reciclaje</Text>
        <Text style={styles.headerSub}>Fusagasugá, Cundinamarca</Text>
        <View style={styles.countBadgeHeader}>
          <Text style={styles.countText}>📍 {RECYCLING_POINTS.length} puntos verificados</Text>
        </View>
      </LinearGradient>

      <ScrollView contentContainerStyle={styles.listContent}>
        {RECYCLING_POINTS.map(punto => (
          <TouchableOpacity
            key={punto.id}
            style={[styles.pointCard, puntoSeleccionado?.id === punto.id && styles.pointCardSelected]}
            onPress={() => setPuntoSeleccionado(puntoSeleccionado?.id === punto.id ? null : punto)}
            activeOpacity={0.85}
          >
            <View style={styles.pointHeader}>
              <View style={styles.pointIconCircle}>
                <Text style={styles.pointIcon}>♻️</Text>
              </View>
              <View style={styles.pointInfo}>
                <View style={styles.pointTitleRow}>
                  <Text style={styles.pointName}>{punto.name}</Text>
                  {punto.verified && (
                    <View style={styles.verifiedBadge}>
                      <Text style={styles.verifiedText}>✓</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.pointAddress}>📍 {punto.address}</Text>
              </View>
            </View>

            {/* Categorías de residuos */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesRow}>
              {punto.categories.map(cat => (
                <View key={cat} style={[styles.categoryChip, { backgroundColor: (CategoryColors[cat] ?? Colors.primary) + '25' }]}>
                  <Text style={styles.categoryChipText}>{CATEGORY_EMOJI[cat] ?? '♻️'} {cat}</Text>
                </View>
              ))}
            </ScrollView>

            {/* Detalle expandido */}
            {puntoSeleccionado?.id === punto.id && (
              <View style={styles.expandedContent}>
                {punto.description && (
                  <Text style={styles.description}>{punto.description}</Text>
                )}
                <View style={styles.scheduleBox}>
                  <Text style={styles.scheduleTitle}>🕐 Horario</Text>
                  <Text style={styles.scheduleDays}>{punto.schedule.days.join(', ')}</Text>
                  <Text style={styles.scheduleHours}>{punto.schedule.openTime} – {punto.schedule.closeTime}</Text>
                </View>
                {punto.phone && (
                  <Text style={styles.phone}>📞 {punto.phone}</Text>
                )}
                <TouchableOpacity style={styles.mapsBtn} onPress={() => abrirEnMaps(punto)}>
                  <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.mapsBtnGradient}>
                    <Text style={styles.mapsBtnText}>🗺️ Abrir en Google Maps</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

// ─── Componente de mapa nativo (solo iOS/Android) ─────────────────────────────
function MapNative() {
  const [ubicacionUsuario, setUbicacionUsuario] = useState<{ latitude: number; longitude: number } | null>(null);
  const [puntoSeleccionado, setPuntoSeleccionado] = useState<RecyclingPoint | null>(null);
  const [permisoUbicacion, setPermisoUbicacion] = useState(false);
  const mapRef = React.useRef<any>(null);

  useEffect(() => { solicitarUbicacion(); }, []);

  const solicitarUbicacion = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso de ubicación', 'Activa la ubicación para ver los puntos más cercanos.');
      return;
    }
    setPermisoUbicacion(true);
    try {
      const location = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setUbicacionUsuario({ latitude: location.coords.latitude, longitude: location.coords.longitude });
    } catch { /* sin ubicación */ }
  };

  const abrirEnMaps = (punto: RecyclingPoint) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${punto.latitude},${punto.longitude}`;
    Linking.openURL(url);
  };

  return (
    <SafeAreaView style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={FUSAGASUGA_CENTER}
        showsUserLocation={permisoUbicacion}
        showsCompass
      >
        {RECYCLING_POINTS.map(punto => (
          <Marker
            key={punto.id}
            coordinate={{ latitude: punto.latitude, longitude: punto.longitude }}
            onPress={() => setPuntoSeleccionado(punto)}
          >
            <View style={[styles.marker, punto.verified ? styles.markerVerified : styles.markerUnverified]}>
              <Text style={styles.markerEmoji}>♻️</Text>
            </View>
          </Marker>
        ))}
      </MapView>

      {/* Controles */}
      <View style={styles.controls}>
        {permisoUbicacion && (
          <TouchableOpacity style={styles.controlBtn}
            onPress={() => ubicacionUsuario && mapRef.current?.animateToRegion({ ...ubicacionUsuario, latitudeDelta: 0.02, longitudeDelta: 0.02 })}>
            <Text style={styles.controlEmoji}>📍</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.controlBtn}
          onPress={() => mapRef.current?.animateToRegion(FUSAGASUGA_CENTER)}>
          <Text style={styles.controlEmoji}>🏙️</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.countBadgeMap}>
        <Text style={styles.countText}>🗺️ {RECYCLING_POINTS.length} puntos en Fusagasugá</Text>
      </View>

      {/* Panel de detalle */}
      {puntoSeleccionado && (
        <View style={styles.detailPanel}>
          <TouchableOpacity style={styles.closeBtn} onPress={() => setPuntoSeleccionado(null)}>
            <Text style={styles.closeBtnText}>✕</Text>
          </TouchableOpacity>
          <Text style={styles.detailName}>{puntoSeleccionado.name}</Text>
          <Text style={styles.pointAddress}>📍 {puntoSeleccionado.address}</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesRow}>
            {puntoSeleccionado.categories.map(cat => (
              <View key={cat} style={[styles.categoryChip, { backgroundColor: (CategoryColors[cat] ?? Colors.primary) + '25' }]}>
                <Text style={styles.categoryChipText}>{CATEGORY_EMOJI[cat]} {cat}</Text>
              </View>
            ))}
          </ScrollView>
          <Text style={styles.scheduleDays}>{puntoSeleccionado.schedule.days.join(', ')}</Text>
          <Text style={styles.scheduleHours}>{puntoSeleccionado.schedule.openTime} – {puntoSeleccionado.schedule.closeTime}</Text>
          <TouchableOpacity style={styles.mapsBtn} onPress={() => abrirEnMaps(puntoSeleccionado)}>
            <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.mapsBtnGradient}>
              <Text style={styles.mapsBtnText}>🗺️ Abrir en Google Maps</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

// ─── Exportación: elige entre mapa nativo o lista web ────────────────────────
export default function MapScreen() {
  return Platform.OS === 'web' ? <MapList /> : <MapNative />;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  // Header (vista lista/web)
  header: { padding: 24, paddingTop: 16, paddingBottom: 28, alignItems: 'center' },
  headerEmoji: { fontSize: 40 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#fff', marginTop: 6 },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 2 },
  countBadgeHeader: { marginTop: 10, backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 6 },
  countText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  // Lista
  listContent: { padding: 16, paddingBottom: 32 },
  pointCard: { backgroundColor: Colors.surface, borderRadius: 18, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3 },
  pointCardSelected: { borderWidth: 2, borderColor: Colors.primary },
  pointHeader: { flexDirection: 'row', gap: 12, marginBottom: 10 },
  pointIconCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: Colors.primary + '20', justifyContent: 'center', alignItems: 'center' },
  pointIcon: { fontSize: 26 },
  pointInfo: { flex: 1 },
  pointTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  pointName: { flex: 1, fontSize: 15, fontWeight: '800', color: Colors.textPrimary },
  verifiedBadge: { backgroundColor: Colors.success, borderRadius: 10, width: 20, height: 20, justifyContent: 'center', alignItems: 'center' },
  verifiedText: { color: '#fff', fontSize: 11, fontWeight: '800' },
  pointAddress: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  categoriesRow: { marginBottom: 8 },
  categoryChip: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4, marginRight: 6 },
  categoryChipText: { fontSize: 12, color: Colors.textPrimary },
  // Detalle expandido
  expandedContent: { borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: 12, marginTop: 4 },
  description: { fontSize: 13, color: Colors.textSecondary, lineHeight: 18, marginBottom: 10 },
  scheduleBox: { backgroundColor: Colors.background, borderRadius: 12, padding: 12, marginBottom: 8 },
  scheduleTitle: { fontSize: 13, fontWeight: '700', color: Colors.textPrimary, marginBottom: 4 },
  scheduleDays: { fontSize: 13, color: Colors.textSecondary },
  scheduleHours: { fontSize: 14, fontWeight: '700', color: Colors.primary },
  phone: { fontSize: 13, color: Colors.primary, fontWeight: '600', marginBottom: 10 },
  mapsBtn: { borderRadius: 12, overflow: 'hidden', marginTop: 4 },
  mapsBtnGradient: { paddingVertical: 12, alignItems: 'center' },
  mapsBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  // Mapa nativo
  map: { flex: 1 },
  controls: { position: 'absolute', right: 16, top: 80, gap: 8 },
  controlBtn: { backgroundColor: Colors.surface, borderRadius: 12, width: 44, height: 44, justifyContent: 'center', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.15, shadowRadius: 4, elevation: 4 },
  controlEmoji: { fontSize: 22 },
  countBadgeMap: { position: 'absolute', top: 16, left: 16, right: 80, backgroundColor: 'rgba(0,0,0,0.65)', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 8 },
  marker: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center', borderWidth: 3 },
  markerVerified: { backgroundColor: Colors.primary, borderColor: Colors.primaryDark },
  markerUnverified: { backgroundColor: Colors.secondary, borderColor: Colors.secondaryDark },
  markerEmoji: { fontSize: 22 },
  detailPanel: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: Colors.surface, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20, paddingBottom: 32, shadowColor: '#000', shadowOffset: { width: 0, height: -4 }, shadowOpacity: 0.15, shadowRadius: 12, elevation: 12 },
  closeBtn: { position: 'absolute', right: 20, top: 20, backgroundColor: Colors.background, borderRadius: 16, width: 32, height: 32, justifyContent: 'center', alignItems: 'center' },
  closeBtnText: { fontSize: 16, color: Colors.textSecondary },
  detailName: { fontSize: 18, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4, paddingRight: 40 },
});
