/**
 * @file ChallengesScreen.tsx
 * @description Pantalla de retos ecológicos de Ecotip.
 *              Muestra los retos diarios, semanales y especiales con su estado de completado.
 *              Compatible con web y móvil (usa confirm() en web, Alert en móvil).
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  SafeAreaView, Platform, Modal, Pressable
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useStore } from '../../store/useStore';
import { Colors } from '../../theme/colors';
import { CHALLENGES } from '../../data/mockData';
import type { RootStackParamList } from '../../navigation/AppNavigator';
import type { Challenge } from '../../data/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const TYPE_LABEL: Record<string, string> = {
  daily: 'Diario', weekly: 'Semanal', special: 'Especial',
};
const TYPE_COLOR: Record<string, string> = {
  daily: Colors.success, weekly: Colors.info, special: Colors.secondary,
};

export default function ChallengesScreen() {
  const navigation = useNavigation<Nav>();
  const user = useStore(s => s.user);
  const completedChallenges = useStore(s => s.completedChallenges);
  const completeChallenge = useStore(s => s.completeChallenge);

  // Modal web-friendly para confirmación
  const [modalData, setModalData] = useState<{
    visible: boolean;
    reto: Challenge | null;
  }>({ visible: false, reto: null });
  // Modal de éxito
  const [exitoData, setExitoData] = useState<{
    visible: boolean;
    mensaje: string;
  }>({ visible: false, mensaje: '' });

  /**
   * Abre el diálogo de confirmación para completar un reto.
   * Usa Modal en web y Alert en móvil para máxima compatibilidad.
   */
  const confirmarReto = (reto: Challenge) => {
    if (completedChallenges.includes(reto.id)) {
      mostrarExito('¡Ya completaste este reto! Sigue buscando más. 💪');
      return;
    }
    if (Platform.OS === 'web') {
      setModalData({ visible: true, reto });
    } else {
      // En móvil usamos Alert nativo
      const { Alert } = require('react-native');
      Alert.alert(
        `Completar: ${reto.title}`,
        `¿Confirmás que realizaste esta actividad?\n\nRecompensa: +${reto.pointsReward} puntos${reto.badgeReward ? ' + 1 badge 🏅' : ''}`,
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Sí, completé el reto ✓',
            onPress: () => ejecutarCompleteReto(reto),
          },
        ]
      );
    }
  };

  /** Ejecuta la lógica de completar el reto y muestra resultado */
  const ejecutarCompleteReto = (reto: Challenge) => {
    completeChallenge(reto.id, reto.pointsReward, reto.badgeReward);
    setModalData({ visible: false, reto: null });
    mostrarExito(`¡Felicitaciones! 🎉\nGanaste ${reto.pointsReward} puntos${reto.badgeReward ? ' y una nueva insignia 🏅' : ''}!`);
  };

  const mostrarExito = (mensaje: string) => {
    setExitoData({ visible: true, mensaje });
  };

  const completados = completedChallenges.length;

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#065F46', '#059669']} style={styles.header}>
        <View style={styles.emojiBubble}>
          <Text style={styles.headerEmoji}>🏆</Text>
        </View>
        <Text style={styles.headerTitle}>Retos Ecológicos</Text>
        <Text style={styles.headerSub}>{completados}/{CHALLENGES.length} retos completados</Text>

        <View style={styles.quickLinks}>
          <TouchableOpacity style={styles.quickLink} onPress={() => navigation.navigate('Leaderboard')}>
            <Text style={styles.quickLinkEmoji}>🥇</Text>
            <Text style={styles.quickLinkText}>Clasificación</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickLink} onPress={() => navigation.navigate('Badges')}>
            <Text style={styles.quickLinkEmoji}>🏅</Text>
            <Text style={styles.quickLinkText}>Mis Badges</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      <FlatList
        data={CHALLENGES}
        contentContainerStyle={styles.list}
        keyExtractor={item => item.id}
        renderItem={({ item }) => {
          const completado = completedChallenges.includes(item.id);
          return (
            <View style={[styles.card, completado && styles.cardCompleted]}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardEmoji}>{item.emoji}</Text>
                <View style={styles.cardInfo}>
                  <View style={styles.cardMeta}>
                    <View style={[styles.typeBadge, { backgroundColor: TYPE_COLOR[item.type] + '25' }]}>
                      <Text style={[styles.typeText, { color: TYPE_COLOR[item.type] }]}>
                        {TYPE_LABEL[item.type]}
                      </Text>
                    </View>
                    {item.expiresInHours && !completado && (
                      <Text style={styles.expires}>⏱ {item.expiresInHours}h</Text>
                    )}
                  </View>
                  <Text style={styles.cardTitle}>{item.title}</Text>
                  <Text style={styles.cardDesc}>{item.description}</Text>
                </View>
              </View>

              <View style={styles.cardFooter}>
                <View style={styles.rewardRow}>
                  <Text style={styles.rewardText}>+{item.pointsReward} pts</Text>
                  {item.badgeReward && <Text style={styles.rewardBadge}>+ 🏅 Badge</Text>}
                </View>
                <TouchableOpacity
                  style={[styles.actionBtn, completado && styles.actionBtnDone]}
                  onPress={() => confirmarReto(item)}
                >
                  <Text style={styles.actionBtnText}>
                    {completado ? '✓ Completado' : 'Completar'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        }}
      />

      {/* Modal de confirmación (para web) */}
      <Modal
        visible={modalData.visible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalData({ visible: false, reto: null })}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setModalData({ visible: false, reto: null })}>
          <Pressable style={styles.modalBox} onPress={e => e.stopPropagation()}>
            <Text style={styles.modalEmoji}>{modalData.reto?.emoji}</Text>
            <Text style={styles.modalTitle}>{modalData.reto?.title}</Text>
            <Text style={styles.modalMsg}>
              ¿Confirmás que realizaste esta actividad?{'\n\n'}
              <Text style={styles.modalPts}>+{modalData.reto?.pointsReward} puntos</Text>
              {modalData.reto?.badgeReward ? '  🏅 + Badge' : ''}
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.modalCancelBtn}
                onPress={() => setModalData({ visible: false, reto: null })}
              >
                <Text style={styles.modalCancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.modalConfirmBtn}
                onPress={() => modalData.reto && ejecutarCompleteReto(modalData.reto)}
              >
                <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.modalConfirmGradient}>
                  <Text style={styles.modalConfirmText}>¡Sí, completé el reto! ✓</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Modal de éxito */}
      <Modal
        visible={exitoData.visible}
        transparent
        animationType="fade"
        onRequestClose={() => setExitoData({ visible: false, mensaje: '' })}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setExitoData({ visible: false, mensaje: '' })}>
          <View style={styles.successBox}>
            <Text style={styles.successEmoji}>🎉</Text>
            <Text style={styles.successMsg}>{exitoData.mensaje}</Text>
            <TouchableOpacity
              style={styles.successBtn}
              onPress={() => setExitoData({ visible: false, mensaje: '' })}
            >
              <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.successBtnGradient}>
                <Text style={styles.successBtnText}>¡Genial!</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: 24, paddingTop: 16, paddingBottom: 24, alignItems: 'center' },
  emojiBubble: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 8 },
  headerEmoji: { fontSize: 40 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)', marginTop: 4, marginBottom: 16 },
  quickLinks: { flexDirection: 'row', gap: 12 },
  quickLink: { backgroundColor: 'rgba(255,255,255,0.25)', borderRadius: 14, paddingHorizontal: 20, paddingVertical: 10, alignItems: 'center' },
  quickLinkEmoji: { fontSize: 24 },
  quickLinkText: { color: '#fff', fontSize: 12, fontWeight: '600', marginTop: 2 },
  list: { padding: 16 },
  card: { backgroundColor: Colors.surface, borderRadius: 18, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 6, elevation: 3 },
  cardCompleted: { opacity: 0.65, borderWidth: 1.5, borderColor: Colors.success },
  cardHeader: { flexDirection: 'row', gap: 12, marginBottom: 12 },
  cardEmoji: { fontSize: 40, marginTop: 4 },
  cardInfo: { flex: 1 },
  cardMeta: { flexDirection: 'row', gap: 8, marginBottom: 4 },
  typeBadge: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 3 },
  typeText: { fontSize: 11, fontWeight: '700' },
  expires: { fontSize: 12, color: Colors.warning },
  cardTitle: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary, marginBottom: 2 },
  cardDesc: { fontSize: 13, color: Colors.textSecondary },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  rewardRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },
  rewardText: { fontSize: 15, fontWeight: '800', color: Colors.primary },
  rewardBadge: { fontSize: 12, color: Colors.secondary },
  actionBtn: { backgroundColor: Colors.primary, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 8 },
  actionBtnDone: { backgroundColor: Colors.success },
  actionBtnText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  // Modal de confirmación
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.55)', justifyContent: 'center', alignItems: 'center', padding: 24 },
  modalBox: { backgroundColor: Colors.surface, borderRadius: 24, padding: 28, width: '100%', maxWidth: 400, alignItems: 'center' },
  modalEmoji: { fontSize: 52, marginBottom: 8 },
  modalTitle: { fontSize: 18, fontWeight: '800', color: Colors.textPrimary, textAlign: 'center', marginBottom: 10 },
  modalMsg: { fontSize: 15, color: Colors.textSecondary, textAlign: 'center', lineHeight: 22, marginBottom: 24 },
  modalPts: { fontSize: 16, fontWeight: '800', color: Colors.primary },
  modalButtons: { flexDirection: 'row', gap: 10, width: '100%' },
  modalCancelBtn: { flex: 1, borderRadius: 12, borderWidth: 1.5, borderColor: Colors.border, paddingVertical: 12, alignItems: 'center' },
  modalCancelText: { color: Colors.textSecondary, fontWeight: '600' },
  modalConfirmBtn: { flex: 2, borderRadius: 12, overflow: 'hidden' },
  modalConfirmGradient: { paddingVertical: 12, alignItems: 'center' },
  modalConfirmText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  // Modal de éxito
  successBox: { backgroundColor: Colors.surface, borderRadius: 24, padding: 32, maxWidth: 360, alignItems: 'center' },
  successEmoji: { fontSize: 64, marginBottom: 12 },
  successMsg: { fontSize: 16, color: Colors.textSecondary, textAlign: 'center', lineHeight: 24, marginBottom: 24 },
  successBtn: { borderRadius: 12, overflow: 'hidden', width: '100%' },
  successBtnGradient: { paddingVertical: 14, alignItems: 'center' },
  successBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
