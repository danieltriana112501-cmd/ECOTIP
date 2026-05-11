/**
 * @file CommunityScreen.tsx
 * @description Pantalla de comunidad de Ecotip (versión mínima TRL5).
 *              Muestra el feed de publicaciones de la comunidad y permite crear nuevas.
 *              Los usuarios pueden dar like a publicaciones existentes.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React, { useState } from 'react';
import {
  View, Text, StyleSheet, FlatList, TouchableOpacity,
  SafeAreaView, Modal, TextInput, Pressable
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../../store/useStore';
import { Colors } from '../../theme/colors';

export default function CommunityScreen() {
  const navigation = useNavigation();
  const user = useStore(s => s.user);
  const communityPosts = useStore(s => s.communityPosts);
  const addCommunityPost = useStore(s => s.addCommunityPost);
  const toggleLikePost = useStore(s => s.toggleLikePost);

  const [modalVisible, setModalVisible] = useState(false);
  const [titulo, setTitulo] = useState('');
  const [contenido, setContenido] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [errorPost, setErrorPost] = useState('');

  /** Publica una nueva entrada en la comunidad */
  const publicar = async () => {
    if (!titulo.trim() || titulo.trim().length < 5) {
      setErrorPost('⚠️ El título debe tener al menos 5 caracteres');
      return;
    }
    if (!contenido.trim() || contenido.trim().length < 10) {
      setErrorPost('⚠️ El contenido debe tener al menos 10 caracteres');
      return;
    }
    setErrorPost('');
    setGuardando(true);
    await new Promise(r => setTimeout(r, 600));
    addCommunityPost(titulo, contenido, []);
    setGuardando(false);
    setModalVisible(false);
    setTitulo('');
    setContenido('');
  };

  /** Formatea la fecha de publicación de forma legible */
  const formatarFecha = (isoDate: string): string => {
    const diff = Date.now() - new Date(isoDate).getTime();
    const horas = Math.floor(diff / 3600000);
    if (horas < 1) return 'Hace un momento';
    if (horas < 24) return `Hace ${horas}h`;
    const dias = Math.floor(horas / 24);
    if (dias < 7) return `Hace ${dias} día${dias > 1 ? 's' : ''}`;
    return new Date(isoDate).toLocaleDateString('es-CO');
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={[Colors.info, '#64B5F6']} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>← Volver</Text>
        </TouchableOpacity>
        <View style={styles.emojiBubble}>
          <Text style={styles.headerEmoji}>🌍</Text>
        </View>
        <Text style={styles.headerTitle}>Comunidad Ecotip</Text>
        <Text style={styles.headerSub}>Comparte tips y experiencias de reciclaje</Text>
      </LinearGradient>

      <FlatList
        data={communityPosts}
        contentContainerStyle={styles.feed}
        keyExtractor={item => item.id}
        renderItem={({ item }) => {
          const yaLikeado = user ? item.likes.includes(user.uid) : false;
          return (
            <View style={styles.postCard}>
              {/* Autor */}
              <View style={styles.postHeader}>
                <View style={styles.authorAvatar}>
                  <Text style={styles.authorEmoji}>{item.authorEmoji}</Text>
                </View>
                <View style={styles.authorInfo}>
                  <Text style={styles.authorName}>{item.authorName}</Text>
                  <Text style={styles.postDate}>{formatarFecha(item.createdAt)}</Text>
                </View>
              </View>

              {/* Contenido */}
              <Text style={styles.postTitle}>{item.title}</Text>
              <Text style={styles.postContent} numberOfLines={4}>{item.content}</Text>

              {/* Tags */}
              {item.tags.length > 0 && (
                <View style={styles.tagsRow}>
                  {item.tags.map(tag => (
                    <View key={tag} style={styles.tag}>
                      <Text style={styles.tagText}>#{tag}</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* Acciones */}
              <View style={styles.postActions}>
                <TouchableOpacity
                  style={styles.likeBtn}
                  onPress={() => user && toggleLikePost(item.id)}
                >
                  <Text style={styles.likeEmoji}>{yaLikeado ? '❤️' : '🤍'}</Text>
                  <Text style={[styles.likeCount, yaLikeado && styles.likeCountActive]}>
                    {item.likes.length}
                  </Text>
                </TouchableOpacity>
                <Text style={styles.comments}>💬 {item.commentsCount}</Text>
              </View>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🌱</Text>
            <Text style={styles.emptyText}>¡Sé el primero en publicar!</Text>
          </View>
        }
      />

      {/* FAB para crear publicación */}
      <TouchableOpacity style={styles.fab} onPress={() => setModalVisible(true)}>
        <LinearGradient colors={[Colors.info, '#64B5F6']} style={styles.fabGradient}>
          <Text style={styles.fabText}>✏️</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Modal de nueva publicación */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nueva publicación 🌍</Text>

            {!!errorPost && (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{errorPost}</Text>
              </View>
            )}

            <Text style={styles.inputLabel}>Título</Text>
            <TextInput
              style={styles.modalInput}
              value={titulo}
              onChangeText={v => { setTitulo(v); setErrorPost(''); }}
              placeholder="¿Sobre qué quieres compartir?"
              placeholderTextColor={Colors.textMuted}
              maxLength={80}
            />

            <Text style={styles.inputLabel}>Contenido</Text>
            <TextInput
              style={[styles.modalInput, styles.modalInputMulti]}
              value={contenido}
              onChangeText={v => { setContenido(v); setErrorPost(''); }}
              placeholder="Comparte tu tip, experiencia o pregunta sobre reciclaje..."
              placeholderTextColor={Colors.textMuted}
              multiline
              maxLength={500}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => { setModalVisible(false); setErrorPost(''); }}>
                <Text style={styles.cancelBtnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.publishBtn} onPress={publicar} disabled={guardando}>
                <LinearGradient colors={[Colors.info, '#64B5F6']} style={styles.publishGradient}>
                  <Text style={styles.publishBtnText}>{guardando ? 'Publicando...' : 'Publicar 🌍'}</Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: 24, paddingTop: 16, paddingBottom: 28 },
  emojiBubble: { width: 80, height: 80, borderRadius: 40, backgroundColor: 'rgba(255,255,255,0.2)', justifyContent: 'center', alignItems: 'center', marginBottom: 6, alignSelf: 'center' },
  backBtn: { marginBottom: 12 },
  backText: { color: 'rgba(255,255,255,0.9)', fontSize: 16 },
  headerEmoji: { fontSize: 38, textAlign: 'center' },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#fff', textAlign: 'center', marginTop: 6 },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)', textAlign: 'center', marginTop: 4 },
  feed: { padding: 16, paddingBottom: 100 },
  postCard: { backgroundColor: Colors.surface, borderRadius: 18, padding: 16, marginBottom: 12, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 6, elevation: 3 },
  postHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  authorAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: Colors.background, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  authorEmoji: { fontSize: 26 },
  authorInfo: {},
  authorName: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary },
  postDate: { fontSize: 12, color: Colors.textMuted },
  postTitle: { fontSize: 16, fontWeight: '800', color: Colors.textPrimary, marginBottom: 6 },
  postContent: { fontSize: 14, color: Colors.textSecondary, lineHeight: 20, marginBottom: 10 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 12 },
  tag: { backgroundColor: Colors.info + '20', borderRadius: 10, paddingHorizontal: 10, paddingVertical: 3 },
  tagText: { fontSize: 12, color: Colors.info, fontWeight: '600' },
  postActions: { flexDirection: 'row', alignItems: 'center', gap: 16, borderTopWidth: 1, borderTopColor: Colors.border, paddingTop: 10 },
  likeBtn: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  likeEmoji: { fontSize: 18 },
  likeCount: { fontSize: 14, color: Colors.textMuted, fontWeight: '600' },
  likeCountActive: { color: Colors.error },
  comments: { fontSize: 14, color: Colors.textMuted },
  emptyState: { alignItems: 'center', padding: 40 },
  emptyEmoji: { fontSize: 56, marginBottom: 12 },
  emptyText: { fontSize: 16, color: Colors.textSecondary },
  fab: { position: 'absolute', bottom: 24, right: 24, borderRadius: 32, overflow: 'hidden', shadowColor: Colors.info, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8, elevation: 8 },
  fabGradient: { width: 64, height: 64, justifyContent: 'center', alignItems: 'center' },
  fabText: { fontSize: 28 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: Colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 40 },
  modalTitle: { fontSize: 20, fontWeight: '800', color: Colors.textPrimary, textAlign: 'center', marginBottom: 20 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary, marginBottom: 8 },
  modalInput: { backgroundColor: Colors.background, borderRadius: 12, borderWidth: 1.5, borderColor: Colors.border, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16, color: Colors.textPrimary, marginBottom: 14 },
  modalInputMulti: { height: 100, textAlignVertical: 'top' },
  modalButtons: { flexDirection: 'row', gap: 12 },
  cancelBtn: { flex: 1, borderRadius: 12, borderWidth: 1.5, borderColor: Colors.border, paddingVertical: 14, alignItems: 'center' },
  cancelBtnText: { color: Colors.textSecondary, fontWeight: '600', fontSize: 15 },
  publishBtn: { flex: 2, borderRadius: 12, overflow: 'hidden' },
  publishGradient: { paddingVertical: 14, alignItems: 'center' },
  publishBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  errorBox: { backgroundColor: '#FEF2F2', borderRadius: 10, padding: 10, marginBottom: 12, borderWidth: 1, borderColor: '#FECACA' },
  errorText: { color: '#DC2626', fontSize: 13, fontWeight: '500' },
});
