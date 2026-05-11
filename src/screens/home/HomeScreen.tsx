/**
 * @file HomeScreen.tsx
 * @description Pantalla principal (Dashboard) de Ecotip.
 *              Muestra el resumen de puntos del usuario, nivel, reto del día y accesos
 *              rápidos a los módulos principales de la aplicación.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  SafeAreaView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useStore } from '../../store/useStore';
import { Colors } from '../../theme/colors';
import { USER_LEVELS, CHALLENGES } from '../../data/mockData';
import type { RootStackParamList } from '../../navigation/AppNavigator';

type Nav = NativeStackNavigationProp<RootStackParamList>;

/** Calcula el porcentaje de progreso al siguiente nivel */
function calcularProgreso(points: number, level: number): number {
  const nivelActual = USER_LEVELS.find(l => l.level === level);
  if (!nivelActual) return 100;
  const rango = nivelActual.maxPoints - nivelActual.minPoints;
  const avance = points - nivelActual.minPoints;
  return Math.min(Math.round((avance / rango) * 100), 100);
}

export default function HomeScreen() {
  const navigation = useNavigation<Nav>();
  const user = useStore(s => s.user);
  const completedChallenges = useStore(s => s.completedChallenges);

  if (!user) return null;

  const nivelInfo = USER_LEVELS.find(l => l.level === user.level) ?? USER_LEVELS[0];
  const progreso = calcularProgreso(user.points, user.level);
  const retoDiario = CHALLENGES.find(c => c.type === 'daily' && !completedChallenges.includes(c.id));

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header con gradiente y datos del usuario */}
        <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>¡Hola, {user.displayName.split(' ')[0]}! 👋</Text>
              <Text style={styles.subGreeting}>Sigamos cuidando el planeta</Text>
            </View>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarEmoji}>{nivelInfo.emoji}</Text>
            </View>
          </View>

          {/* Tarjeta de puntos y nivel */}
          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{user.points}</Text>
              <Text style={styles.statLabel}>Puntos</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>Nv. {user.level}</Text>
              <Text style={styles.statLabel}>{nivelInfo.name}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{user.badges.length}</Text>
              <Text style={styles.statLabel}>Badges</Text>
            </View>
          </View>

          {/* Barra de progreso al siguiente nivel */}
          <View style={styles.progressContainer}>
            <View style={styles.progressHeader}>
              <Text style={styles.progressLabel}>Progreso al nivel {user.level + 1}</Text>
              <Text style={styles.progressPercent}>{progreso}%</Text>
            </View>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${progreso}%` }]} />
            </View>
          </View>
        </LinearGradient>

        <View style={styles.content}>
          {/* Reto del día */}
          {retoDiario && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>🌟 Reto del día</Text>
              <TouchableOpacity
                style={styles.challengeCard}
                onPress={() => navigation.navigate('Retos' as any)}
              >
                <Text style={styles.challengeEmoji}>{retoDiario.emoji}</Text>
                <View style={styles.challengeInfo}>
                  <Text style={styles.challengeTitle}>{retoDiario.title}</Text>
                  <Text style={styles.challengeDesc}>{retoDiario.description}</Text>
                </View>
                <View style={styles.challengePoints}>
                  <Text style={styles.challengePointsText}>+{retoDiario.pointsReward}</Text>
                  <Text style={styles.challengePointsLabel}>pts</Text>
                </View>
              </TouchableOpacity>
            </View>
          )}

          {/* Accesos rápidos */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>⚡ Acceso rápido</Text>
            <View style={styles.quickGrid}>
              {[
                { icon: '📚', label: 'Aprender', color: Colors.paper, screen: 'Aprender' },
                { icon: '🗺️', label: 'Mapa',     color: Colors.primary, screen: 'Mapa' },
                { icon: '🔍', label: 'Scanner',  color: Colors.secondary, screen: 'Scanner' },
                { icon: '🏆', label: 'Retos',    color: Colors.electronic, screen: 'Retos' },
                { icon: '🌍', label: 'Comunidad', color: Colors.glass, screen: 'Community' },
                { icon: '👤', label: 'Perfil',   color: Colors.metal, screen: 'Perfil' },
              ].map(item => (
                <TouchableOpacity
                  key={item.label}
                  style={styles.quickItem}
                  onPress={() => navigation.navigate(item.screen as any)}
                >
                  <LinearGradient colors={[item.color, item.color + 'BB']} style={styles.quickIcon}>
                    <Text style={styles.quickEmoji}>{item.icon}</Text>
                  </LinearGradient>
                  <Text style={styles.quickLabel}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Historial reciente */}
          {user.recyclingLog.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>📋 Actividad reciente</Text>
              {user.recyclingLog.slice(0, 3).map(entry => (
                <View key={entry.id} style={styles.logItem}>
                  <Text style={styles.logEmoji}>♻️</Text>
                  <View style={styles.logInfo}>
                    <Text style={styles.logType}>{entry.type} × {entry.quantity}</Text>
                    <Text style={styles.logDate}>{new Date(entry.date).toLocaleDateString('es-CO')}</Text>
                  </View>
                  <Text style={styles.logPoints}>+{entry.pointsEarned} pts</Text>
                </View>
              ))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* FAB: Botón flotante para Scanner */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('Scanner')}
      >
        <LinearGradient colors={[Colors.secondary, Colors.secondaryLight]} style={styles.fabGradient}>
          <Text style={styles.fabIcon}>📷</Text>
        </LinearGradient>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: 24, paddingTop: 16, paddingBottom: 32 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  greeting: { fontSize: 22, fontWeight: '800', color: '#fff' },
  subGreeting: { fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  avatarCircle: { width: 52, height: 52, borderRadius: 26, backgroundColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center' },
  avatarEmoji: { fontSize: 28 },
  statsCard: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 16, padding: 16, flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  statItem: { alignItems: 'center' },
  statValue: { fontSize: 22, fontWeight: '800', color: '#fff' },
  statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  statDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.3)' },
  progressContainer: {},
  progressHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressLabel: { color: 'rgba(255,255,255,0.9)', fontSize: 13 },
  progressPercent: { color: '#fff', fontSize: 13, fontWeight: '700' },
  progressBar: { height: 8, backgroundColor: 'rgba(255,255,255,0.3)', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#fff', borderRadius: 4 },
  content: { padding: 20 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: Colors.textPrimary, marginBottom: 12 },
  challengeCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: 16, padding: 16, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 3 },
  challengeEmoji: { fontSize: 36, marginRight: 14 },
  challengeInfo: { flex: 1 },
  challengeTitle: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  challengeDesc: { fontSize: 13, color: Colors.textSecondary, marginTop: 2 },
  challengePoints: { alignItems: 'center', backgroundColor: Colors.primary + '20', borderRadius: 10, padding: 8 },
  challengePointsText: { fontSize: 16, fontWeight: '800', color: Colors.primary },
  challengePointsLabel: { fontSize: 10, color: Colors.primary },
  quickGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  quickItem: { width: '29%', alignItems: 'center' },
  quickIcon: { width: 60, height: 60, borderRadius: 18, justifyContent: 'center', alignItems: 'center', marginBottom: 6 },
  quickEmoji: { fontSize: 28 },
  quickLabel: { fontSize: 12, fontWeight: '600', color: Colors.textPrimary },
  logItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: 12, padding: 12, marginBottom: 8 },
  logEmoji: { fontSize: 24, marginRight: 12 },
  logInfo: { flex: 1 },
  logType: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary, textTransform: 'capitalize' },
  logDate: { fontSize: 12, color: Colors.textMuted },
  logPoints: { fontSize: 14, fontWeight: '700', color: Colors.primary },
  fab: { position: 'absolute', bottom: 24, right: 24, borderRadius: 32, overflow: 'hidden', shadowColor: Colors.secondary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8, elevation: 8 },
  fabGradient: { width: 64, height: 64, justifyContent: 'center', alignItems: 'center' },
  fabIcon: { fontSize: 28 },
});
