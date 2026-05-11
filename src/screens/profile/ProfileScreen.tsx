/**
 * @file ProfileScreen.tsx
 * @description Pantalla de perfil del usuario en Ecotip.
 *              Muestra nivel, puntos, badges obtenidos, historial de actividades de reciclaje
 *              y acceso al registro manual de actividades.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity,
  SafeAreaView, Modal, TextInput, Pressable, Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useStore } from '../../store/useStore';
import { Colors, CategoryColors } from '../../theme/colors';
import { USER_LEVELS, BADGES } from '../../data/mockData';
import type { RootStackParamList } from '../../navigation/AppNavigator';
import type { WasteCategory } from '../../data/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

const WASTE_TYPES: { id: WasteCategory; label: string; emoji: string }[] = [
  { id: 'paper', label: 'Papel', emoji: '📄' },
  { id: 'plastic', label: 'Plástico', emoji: '♻️' },
  { id: 'glass', label: 'Vidrio', emoji: '🫙' },
  { id: 'organic', label: 'Orgánico', emoji: '🌱' },
  { id: 'electronic', label: 'Electrónico', emoji: '📱' },
  { id: 'metal', label: 'Metal', emoji: '🥫' },
];

export default function ProfileScreen() {
  const navigation = useNavigation<Nav>();
  const user = useStore(s => s.user);
  const logout = useStore(s => s.logout);
  const logRecyclingActivity = useStore(s => s.logRecyclingActivity);

  const [modalVisible, setModalVisible] = useState(false);
  const [tipoSeleccionado, setTipoSeleccionado] = useState<WasteCategory>('plastic');
  const [cantidad, setCantidad] = useState('1');
  const [descripcion, setDescripcion] = useState('');
  const [logoutConfirm, setLogoutConfirm] = useState(false);
  const [mensajeExito, setMensajeExito] = useState('');

  if (!user) return null;

  const nivelInfo = USER_LEVELS.find(l => l.level === user.level) ?? USER_LEVELS[0];
  const badgesObtenidos = BADGES.filter(b => user.badges.includes(b.id));

  /** Registra una nueva actividad de reciclaje manual */
  const registrarActividad = () => {
    const cantidadNum = parseInt(cantidad, 10);
    if (isNaN(cantidadNum) || cantidadNum < 1) {
      setMensajeExito('⚠️ Ingresa una cantidad válida (número mayor a 0)');
      return;
    }
    logRecyclingActivity(tipoSeleccionado, cantidadNum, descripcion || undefined);
    setModalVisible(false);
    setCantidad('1');
    setDescripcion('');
    setMensajeExito(`♻️ ¡Actividad registrada! +${cantidadNum * 10} puntos ganados.`);
  };

  const confirmarLogout = () => {
    if (Platform.OS === 'web') {
      setLogoutConfirm(true);
    } else {
      const { Alert } = require('react-native');
      Alert.alert('Cerrar sesión', '¿Seguro que quieres salir?', [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Salir', style: 'destructive', onPress: logout },
      ]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header de perfil */}
        <LinearGradient colors={[Colors.primaryDark, Colors.primary]} style={styles.header}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarEmoji}>{nivelInfo.emoji}</Text>
            </View>
            <Text style={styles.userName}>{user.displayName}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
            <View style={styles.levelBadge}>
              <Text style={styles.levelText}>Nivel {user.level} · {nivelInfo.name}</Text>
            </View>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{user.points}</Text>
              <Text style={styles.statLabel}>Puntos</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{user.badges.length}</Text>
              <Text style={styles.statLabel}>Badges</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{user.recyclingLog.length}</Text>
              <Text style={styles.statLabel}>Actividades</Text>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          {/* Botones de acción */}
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.actionBtn} onPress={() => setModalVisible(true)}>
              <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.actionGradient}>
                <Text style={styles.actionEmoji}>➕</Text>
                <Text style={styles.actionText}>Registrar actividad</Text>
              </LinearGradient>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtn} onPress={() => navigation.navigate('Community')}>
              <LinearGradient colors={[Colors.info, '#64B5F6']} style={styles.actionGradient}>
                <Text style={styles.actionEmoji}>🌍</Text>
                <Text style={styles.actionText}>Comunidad</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* Badges obtenidos */}
          {badgesObtenidos.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>🏅 Mis Insignias</Text>
                <TouchableOpacity onPress={() => navigation.navigate('Badges')}>
                  <Text style={styles.seeAll}>Ver todas →</Text>
                </TouchableOpacity>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {badgesObtenidos.map(badge => (
                  <View key={badge.id} style={styles.badgeItem}>
                    <Text style={styles.badgeEmoji}>{badge.emoji}</Text>
                    <Text style={styles.badgeName}>{badge.name}</Text>
                  </View>
                ))}
              </ScrollView>
            </View>
          )}

          {/* Historial de actividades */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📋 Historial de Reciclaje</Text>
            {user.recyclingLog.length === 0 ? (
              <View style={styles.emptyState}>
                <Text style={styles.emptyEmoji}>♻️</Text>
                <Text style={styles.emptyText}>Aún no has registrado actividades. ¡Empieza hoy!</Text>
                <TouchableOpacity onPress={() => setModalVisible(true)}>
                  <Text style={styles.emptyAction}>+ Registrar primera actividad</Text>
                </TouchableOpacity>
              </View>
            ) : (
              user.recyclingLog.slice(0, 5).map(entry => (
                <View key={entry.id} style={styles.logItem}>
                  <View style={[styles.logDot, { backgroundColor: CategoryColors[entry.type] ?? Colors.primary }]} />
                  <View style={styles.logInfo}>
                    <Text style={styles.logType}>{entry.type} × {entry.quantity} unidades</Text>
                    {entry.description && <Text style={styles.logDesc}>{entry.description}</Text>}
                    <Text style={styles.logDate}>{new Date(entry.date).toLocaleDateString('es-CO')}</Text>
                  </View>
                  <Text style={styles.logPoints}>+{entry.pointsEarned} pts</Text>
                </View>
              ))
            )}
          </View>

          {/* Cerrar sesión */}
          <TouchableOpacity style={styles.logoutBtn} onPress={confirmarLogout}>
            <Text style={styles.logoutText}>🚪 Cerrar sesión</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal para registrar actividad */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <Pressable style={styles.modalOverlay} onPress={() => setModalVisible(false)}>
          <Pressable style={styles.modalContent} onPress={e => e.stopPropagation()}>
            <Text style={styles.modalTitle}>♻️ Registrar Actividad</Text>

            <Text style={styles.inputLabel}>Tipo de residuo</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.typeSelector}>
              {WASTE_TYPES.map(tipo => (
                <TouchableOpacity
                  key={tipo.id}
                  style={[styles.typeChip, tipoSeleccionado === tipo.id && styles.typeChipSelected]}
                  onPress={() => setTipoSeleccionado(tipo.id)}
                >
                  <Text style={styles.typeChipEmoji}>{tipo.emoji}</Text>
                  <Text style={[styles.typeChipText, tipoSeleccionado === tipo.id && styles.typeChipTextSelected]}>
                    {tipo.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <Text style={styles.inputLabel}>Cantidad (unidades)</Text>
            <TextInput
              style={styles.modalInput}
              value={cantidad}
              onChangeText={setCantidad}
              keyboardType="numeric"
              placeholder="Ej: 3"
              placeholderTextColor={Colors.textMuted}
            />

            <Text style={styles.inputLabel}>Descripción (opcional)</Text>
            <TextInput
              style={[styles.modalInput, styles.modalInputMulti]}
              value={descripcion}
              onChangeText={setDescripcion}
              placeholder="Ej: Botellas del almuerzo"
              placeholderTextColor={Colors.textMuted}
              multiline
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={registrarActividad}>
                <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.saveBtnGradient}>
                  <Text style={styles.saveBtnText}>Guardar (+{parseInt(cantidad || '0') * 10} pts)</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </Pressable>
        </Pressable>
      </Modal>

      {/* Modal de confirmación de logout */}
      <Modal visible={logoutConfirm} transparent animationType="fade" onRequestClose={() => setLogoutConfirm(false)}>
        <Pressable style={styles.confirmOverlay} onPress={() => setLogoutConfirm(false)}>
          <View style={styles.confirmBox}>
            <Text style={styles.confirmEmoji}>🚪</Text>
            <Text style={styles.confirmTitle}>Cerrar sesión</Text>
            <Text style={styles.confirmMsg}>¿Seguro que quieres salir de Ecotip?</Text>
            <View style={styles.confirmButtons}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setLogoutConfirm(false)}>
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.logoutConfirmBtn} onPress={() => { setLogoutConfirm(false); logout(); }}>
                <Text style={styles.logoutConfirmText}>Sí, salir</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Pressable>
      </Modal>

      {/* Toast de éxito */}
      <Modal visible={!!mensajeExito} transparent animationType="fade" onRequestClose={() => setMensajeExito('')}>
        <Pressable style={styles.confirmOverlay} onPress={() => setMensajeExito('')}>
          <View style={styles.toastBox}>
            <Text style={styles.toastText}>{mensajeExito}</Text>
            <TouchableOpacity onPress={() => setMensajeExito('')}>
              <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.toastBtn}>
                <Text style={styles.toastBtnText}>OK</Text>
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
  header: { padding: 24, paddingTop: 16, paddingBottom: 32 },
  avatarContainer: { alignItems: 'center', marginBottom: 20 },
  avatar: { width: 88, height: 88, borderRadius: 44, backgroundColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarEmoji: { fontSize: 48 },
  userName: { fontSize: 22, fontWeight: '800', color: '#fff' },
  userEmail: { fontSize: 13, color: 'rgba(255,255,255,0.75)', marginTop: 2 },
  levelBadge: { marginTop: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 16, paddingHorizontal: 16, paddingVertical: 5 },
  levelText: { color: '#fff', fontSize: 13, fontWeight: '600' },
  statsRow: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 16, padding: 16, justifyContent: 'space-around' },
  statItem: { alignItems: 'center' },
  statValue: { fontSize: 24, fontWeight: '800', color: '#fff' },
  statLabel: { fontSize: 11, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  statDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.3)' },
  body: { padding: 20 },
  actionRow: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  actionBtn: { flex: 1, borderRadius: 14, overflow: 'hidden' },
  actionGradient: { padding: 16, alignItems: 'center' },
  actionEmoji: { fontSize: 28, marginBottom: 4 },
  actionText: { color: '#fff', fontSize: 13, fontWeight: '700' },
  section: { marginBottom: 24 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: Colors.textPrimary },
  seeAll: { fontSize: 13, color: Colors.primary, fontWeight: '600' },
  badgeItem: { alignItems: 'center', marginRight: 16, backgroundColor: Colors.surface, borderRadius: 14, padding: 12, width: 80 },
  badgeEmoji: { fontSize: 32, marginBottom: 4 },
  badgeName: { fontSize: 10, color: Colors.textSecondary, textAlign: 'center' },
  logItem: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.surface, borderRadius: 12, padding: 14, marginBottom: 8 },
  logDot: { width: 12, height: 12, borderRadius: 6, marginRight: 12 },
  logInfo: { flex: 1 },
  logType: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary, textTransform: 'capitalize' },
  logDesc: { fontSize: 12, color: Colors.textMuted },
  logDate: { fontSize: 12, color: Colors.textMuted, marginTop: 2 },
  logPoints: { fontSize: 14, fontWeight: '800', color: Colors.primary },
  emptyState: { alignItems: 'center', padding: 24, backgroundColor: Colors.surface, borderRadius: 16 },
  emptyEmoji: { fontSize: 44, marginBottom: 8 },
  emptyText: { fontSize: 14, color: Colors.textSecondary, textAlign: 'center', marginBottom: 12 },
  emptyAction: { color: Colors.primary, fontWeight: '700', fontSize: 14 },
  logoutBtn: { borderRadius: 14, borderWidth: 1.5, borderColor: Colors.error, paddingVertical: 14, alignItems: 'center', marginBottom: 32 },
  logoutText: { color: Colors.error, fontSize: 15, fontWeight: '700' },
  // Modal actividad
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: Colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 40 },
  modalTitle: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, marginBottom: 20, textAlign: 'center' },
  inputLabel: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary, marginBottom: 8 },
  typeSelector: { marginBottom: 16 },
  typeChip: { alignItems: 'center', marginRight: 10, backgroundColor: Colors.background, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1.5, borderColor: Colors.border },
  typeChipSelected: { borderColor: Colors.primary, backgroundColor: Colors.primary + '15' },
  typeChipEmoji: { fontSize: 24, marginBottom: 2 },
  typeChipText: { fontSize: 12, color: Colors.textSecondary },
  typeChipTextSelected: { color: Colors.primary, fontWeight: '700' },
  modalInput: { backgroundColor: Colors.background, borderRadius: 12, borderWidth: 1.5, borderColor: Colors.border, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16, color: Colors.textPrimary, marginBottom: 14 },
  modalInputMulti: { height: 80, textAlignVertical: 'top' },
  modalButtons: { flexDirection: 'row', gap: 12 },
  cancelBtn: { flex: 1, borderRadius: 12, borderWidth: 1.5, borderColor: Colors.border, paddingVertical: 14, alignItems: 'center' },
  cancelBtnText: { color: Colors.textSecondary, fontWeight: '600', fontSize: 15 },
  saveBtn: { flex: 2, borderRadius: 12, overflow: 'hidden' },
  saveBtnGradient: { paddingVertical: 14, alignItems: 'center' },
  saveBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  // Confirm logout
  confirmOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center', padding: 32 },
  confirmBox: { backgroundColor: Colors.surface, borderRadius: 24, padding: 28, width: '100%', maxWidth: 360, alignItems: 'center' },
  confirmEmoji: { fontSize: 48, marginBottom: 8 },
  confirmTitle: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, marginBottom: 8 },
  confirmMsg: { fontSize: 15, color: Colors.textSecondary, textAlign: 'center', marginBottom: 24 },
  confirmButtons: { flexDirection: 'row', gap: 10, width: '100%' },
  logoutConfirmBtn: { flex: 1, backgroundColor: Colors.error, borderRadius: 12, paddingVertical: 14, alignItems: 'center' },
  logoutConfirmText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  // Toast éxito
  toastBox: { backgroundColor: Colors.surface, borderRadius: 20, padding: 24, maxWidth: 360, alignItems: 'center', gap: 16 },
  toastText: { fontSize: 16, color: Colors.textPrimary, textAlign: 'center', fontWeight: '600' },
  toastBtn: { borderRadius: 12, paddingHorizontal: 32, paddingVertical: 12 },
  toastBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
});
