/**
 * @file BadgesScreen.tsx
 * @description Pantalla de colección de insignias (badges) de Ecotip.
 *              Muestra todas las insignias disponibles indicando cuáles ha ganado el usuario.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../../store/useStore';
import { Colors } from '../../theme/colors';
import { BADGES } from '../../data/mockData';

const RARITY_COLOR: Record<string, string> = {
  common: Colors.common, rare: Colors.rare, epic: Colors.epic, legendary: Colors.legendary,
};
const RARITY_LABEL: Record<string, string> = {
  common: 'Común', rare: 'Raro', epic: 'Épico', legendary: 'Legendario',
};

export default function BadgesScreen() {
  const navigation = useNavigation();
  const user = useStore(s => s.user);
  const userBadges = user?.badges ?? [];

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={[Colors.epic, '#BA68C8']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>
        <View style={styles.emojiBubble}>
          <Text style={styles.headerEmoji}>🏅</Text>
        </View>
        <Text style={styles.headerTitle}>Mis Insignias</Text>
        <Text style={styles.headerSub}>{userBadges.length} de {BADGES.length} desbloqueadas</Text>
      </LinearGradient>

      <FlatList
        data={BADGES}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        keyExtractor={item => item.id}
        renderItem={({ item }) => {
          const desbloqueada = userBadges.includes(item.id);
          const color = RARITY_COLOR[item.rarity];
          return (
            <View style={[styles.badgeCard, !desbloqueada && styles.badgeLocked]}>
              <LinearGradient
                colors={desbloqueada ? [color + '30', color + '10'] : ['#E0E0E0', '#F5F5F5']}
                style={styles.badgeGradient}
              >
                <Text style={[styles.badgeEmoji, !desbloqueada && styles.locked]}>
                  {desbloqueada ? item.emoji : '🔒'}
                </Text>
                <View style={[styles.rarityBadge, { backgroundColor: desbloqueada ? color + '25' : '#E0E0E030' }]}>
                  <Text style={[styles.rarityText, { color: desbloqueada ? color : Colors.textMuted }]}>
                    {RARITY_LABEL[item.rarity]}
                  </Text>
                </View>
                <Text style={[styles.badgeName, !desbloqueada && styles.lockedText]}>{item.name}</Text>
                <Text style={[styles.badgeDesc, !desbloqueada && styles.lockedText]}>{item.description}</Text>
                {item.pointsRequired && (
                  <Text style={styles.requirement}>⭐ {item.pointsRequired} pts</Text>
                )}
              </LinearGradient>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: 24, paddingTop: 16, paddingBottom: 32 },
  emojiBubble: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 4, alignSelf: 'center' },
  backBtn: { marginBottom: 12 },
  backText: { color: 'rgba(255,255,255,0.9)', fontSize: 16 },
  headerEmoji: { fontSize: 40, textAlign: 'center' },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff', textAlign: 'center', marginTop: 8 },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)', textAlign: 'center', marginTop: 4 },
  grid: { padding: 16 },
  row: { justifyContent: 'space-between', marginBottom: 12 },
  badgeCard: { width: '48%', borderRadius: 18, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6, elevation: 3 },
  badgeLocked: { opacity: 0.55 },
  badgeGradient: { padding: 16, alignItems: 'center' },
  badgeEmoji: { fontSize: 44, marginBottom: 8 },
  locked: { opacity: 0.4 },
  rarityBadge: { borderRadius: 10, paddingHorizontal: 10, paddingVertical: 3, marginBottom: 6 },
  rarityText: { fontSize: 11, fontWeight: '700' },
  badgeName: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary, textAlign: 'center', marginBottom: 4 },
  badgeDesc: { fontSize: 12, color: Colors.textSecondary, textAlign: 'center', lineHeight: 16 },
  lockedText: { color: Colors.textMuted },
  requirement: { fontSize: 11, color: Colors.secondary, marginTop: 6, fontWeight: '600' },
});
