/**
 * @file LeaderboardScreen.tsx
 * @description Pantalla de tabla de clasificación (leaderboard) de Ecotip.
 *              Muestra el top de usuarios por puntos en la comunidad de Fusagasugá.
 *              Resalta la posición del usuario actual.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../../store/useStore';
import { Colors } from '../../theme/colors';
import { LEADERBOARD_USERS, USER_LEVELS } from '../../data/mockData';

const MEDAL: Record<number, string> = { 1: '🥇', 2: '🥈', 3: '🥉' };

export default function LeaderboardScreen() {
  const navigation = useNavigation();
  const user = useStore(s => s.user);

  // Incluir al usuario actual en el leaderboard y ordenar por puntos
  const todosUsuarios = user
    ? [...LEADERBOARD_USERS.filter(u => u.uid !== user.uid), { uid: user.uid, displayName: user.displayName, points: user.points, level: user.level, emoji: '😊' }].sort((a, b) => b.points - a.points)
    : LEADERBOARD_USERS;

  const posicionUsuario = todosUsuarios.findIndex(u => u.uid === user?.uid) + 1;

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#4C1D95', '#6D28D9']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>
        <View style={styles.emojiBubble}>
          <Text style={styles.headerEmoji}>🏆</Text>
        </View>
        <Text style={styles.headerTitle}>Clasificación</Text>
        <Text style={styles.headerSub}>Top recicladores de Fusagasugá</Text>
        {user && (
          <View style={styles.myPositionCard}>
            <Text style={styles.myPositionText}>Tu posición: #{posicionUsuario}</Text>
            <Text style={styles.myPositionPoints}>{user.points} puntos</Text>
          </View>
        )}
      </LinearGradient>

      <FlatList
        data={todosUsuarios.slice(0, 10)}
        contentContainerStyle={styles.list}
        keyExtractor={item => item.uid}
        renderItem={({ item, index }) => {
          const pos = index + 1;
          const esMio = item.uid === user?.uid;
          const nivelInfo = USER_LEVELS.find(l => l.level === item.level);
          return (
            <View style={[styles.row, esMio && styles.rowMio]}>
              <View style={styles.posContainer}>
                {pos <= 3
                  ? <Text style={styles.medal}>{MEDAL[pos]}</Text>
                  : <Text style={styles.posNum}>{pos}</Text>
                }
              </View>
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarEmoji}>{item.emoji}</Text>
              </View>
              <View style={styles.userInfo}>
                <Text style={styles.userName}>{item.displayName}{esMio ? ' (Tú)' : ''}</Text>
                <Text style={styles.userLevel}>{nivelInfo?.name ?? 'Reciclador'}</Text>
              </View>
              <View style={styles.pointsContainer}>
                <Text style={styles.pointsValue}>{item.points}</Text>
                <Text style={styles.pointsLabel}>pts</Text>
              </View>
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
  emojiBubble: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 4 },
  backBtn: { marginBottom: 12 },
  backText: { color: 'rgba(255,255,255,0.9)', fontSize: 16 },
  headerEmoji: { fontSize: 40, textAlign: 'center' },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff', textAlign: 'center', marginTop: 8 },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)', textAlign: 'center', marginTop: 4, marginBottom: 16 },
  myPositionCard: { backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 14, paddingHorizontal: 20, paddingVertical: 10, alignSelf: 'center', flexDirection: 'row', gap: 16 },
  myPositionText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  myPositionPoints: { color: '#fff', fontWeight: '800', fontSize: 14 },
  list: { padding: 16 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: 14, padding: 14, marginBottom: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4, elevation: 2 },
  rowMio: { borderWidth: 2, borderColor: Colors.secondary, backgroundColor: Colors.secondary + '10' },
  posContainer: { width: 36, alignItems: 'center' },
  medal: { fontSize: 24 },
  posNum: { fontSize: 18, fontWeight: '800', color: Colors.textSecondary },
  avatarCircle: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.background, justifyContent: 'center', alignItems: 'center', marginHorizontal: 10 },
  avatarEmoji: { fontSize: 24 },
  userInfo: { flex: 1 },
  userName: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  userLevel: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  pointsContainer: { alignItems: 'flex-end' },
  pointsValue: { fontSize: 18, fontWeight: '800', color: Colors.primary },
  pointsLabel: { fontSize: 11, color: Colors.textMuted },
});
