/**
 * @file ScannerScreen.tsx
 * @description Pantalla de escaneo de productos con IA de Ecotip.
 *              Permite al usuario seleccionar una imagen de la galería o usar
 *              una imagen de ejemplo para clasificar residuos con Gemini AI (simulado).
 *              En la versión con API key real, se conecta a Gemini 1.5 Flash.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, SafeAreaView,
  ActivityIndicator, Image, Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../theme/colors';
import type { RootStackParamList } from '../../navigation/AppNavigator';
import type { ScanResult } from '../../data/types';

type Nav = NativeStackNavigationProp<RootStackParamList>;

/** Respuestas mock para demostración cuando no hay API key de Gemini */
const MOCK_RESULTS: ScanResult[] = [
  { category: 'plastic', confidence: 0.94, itemName: 'Botella PET', recyclable: true, tips: ['Retira la tapa y ponla por separado', 'Aplasta la botella para ahorrar espacio', 'Enjuaga antes de llevar al punto'], containerColor: 'amarillo', explanation: 'Las botellas PET (código 1) son altamente reciclables y tienen alta demanda en la industria.' },
  { category: 'paper', confidence: 0.91, itemName: 'Caja de cartón', recyclable: true, tips: ['Aplana la caja completamente', 'Retira cinta adhesiva y grapas', 'Mantenla seca para conservar calidad'], containerColor: 'azul', explanation: 'El cartón corrugado es uno de los materiales más reciclados. Puede convertirse en papel nuevo.' },
  { category: 'glass', confidence: 0.88, itemName: 'Botella de vidrio', recyclable: true, tips: ['Retira la tapa metálica', 'No es necesario quitar la etiqueta', 'Maneja con cuidado si está rota'], containerColor: 'verde', explanation: 'El vidrio es infinitamente reciclable sin perder calidad. Ahorra energía al reciclarse.' },
  { category: 'organic', confidence: 0.85, itemName: 'Residuos de comida', recyclable: true, tips: ['Úsalos para hacer compost en casa', 'Sepáralos en una bolsa biodegradable', 'No mezcles con otros residuos'], containerColor: 'naranja', explanation: 'Los residuos orgánicos pueden convertirse en abono de alta calidad a través del compostaje.' },
  { category: 'electronic', confidence: 0.90, itemName: 'Pila / batería', recyclable: true, tips: ['NUNCA la botes en la basura normal', 'Llévalas a contenedores rojos especiales', 'En Fusagasugá: CAM Carrera 8 #16-30'], containerColor: 'rojo', explanation: 'Las pilas contienen mercurio y cadmio que contaminan el suelo y el agua subterránea.' },
];

export default function ScannerScreen() {
  const navigation = useNavigation<Nav>();
  const [imagenUri, setImagenUri] = useState<string | null>(null);
  const [analizando, setAnalizando] = useState(false);

  /** Abre la galería para seleccionar una imagen del dispositivo */
  const seleccionarImagen = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso necesario', 'Necesitamos acceso a tu galería para analizar imágenes.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
      base64: false,
    });
    if (!result.canceled && result.assets[0]) {
      setImagenUri(result.assets[0].uri);
    }
  };

  /** Abre la cámara para tomar una foto */
  const abrirCamara = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso necesario', 'Necesitamos acceso a la cámara para escanear productos.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
      base64: false,
    });
    if (!result.canceled && result.assets[0]) {
      setImagenUri(result.assets[0].uri);
    }
  };

  /**
   * Analiza la imagen seleccionada.
   * En producción, enviaría la imagen en base64 a Gemini 1.5 Flash.
   * En el prototipo, devuelve un resultado mock aleatorio.
   */
  const analizarImagen = async () => {
    if (!imagenUri) return;
    setAnalizando(true);

    // Simular delay de llamada a Gemini API (reemplazar con llamada real en Fase 2)
    await new Promise(resolve => setTimeout(resolve, 2500));

    const resultadoAleatorio = MOCK_RESULTS[Math.floor(Math.random() * MOCK_RESULTS.length)];
    setAnalizando(false);
    navigation.navigate('ScanResult', { result: resultadoAleatorio });
  };

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={[Colors.secondary, Colors.secondaryDark]} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Text style={styles.backText}>✕ Cerrar</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>📷 Escáner IA</Text>
        <Text style={styles.headerSub}>Clasifica tus residuos con inteligencia artificial</Text>
      </LinearGradient>

      <View style={styles.body}>
        {/* Área de imagen */}
        <View style={styles.imageArea}>
          {imagenUri ? (
            <Image source={{ uri: imagenUri }} style={styles.previewImage} resizeMode="cover" />
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderEmoji}>📦</Text>
              <Text style={styles.placeholderText}>Toma o selecciona una foto de un residuo para clasificarlo</Text>
            </View>
          )}
        </View>

        {/* Botones de selección de imagen */}
        <View style={styles.pickerButtons}>
          <TouchableOpacity style={styles.pickerBtn} onPress={abrirCamara}>
            <Text style={styles.pickerBtnEmoji}>📸</Text>
            <Text style={styles.pickerBtnText}>Cámara</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.pickerBtn} onPress={seleccionarImagen}>
            <Text style={styles.pickerBtnEmoji}>🖼️</Text>
            <Text style={styles.pickerBtnText}>Galería</Text>
          </TouchableOpacity>
          {imagenUri && (
            <TouchableOpacity style={styles.pickerBtn} onPress={() => setImagenUri(null)}>
              <Text style={styles.pickerBtnEmoji}>🗑️</Text>
              <Text style={styles.pickerBtnText}>Limpiar</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Info de Gemini */}
        <View style={styles.aiInfo}>
          <Text style={styles.aiInfoText}>
            🤖 Análisis con Gemini AI · Clasifica el tipo de residuo y cómo reciclarlo
          </Text>
        </View>

        {/* Botón de análisis */}
        <TouchableOpacity
          style={[styles.analyzeBtn, !imagenUri && styles.analyzeBtnDisabled]}
          onPress={analizarImagen}
          disabled={!imagenUri || analizando}
        >
          <LinearGradient
            colors={imagenUri ? [Colors.primary, Colors.primaryLight] : [Colors.textMuted, Colors.textMuted]}
            style={styles.analyzeGradient}
          >
            {analizando ? (
              <View style={styles.analyzingRow}>
                <ActivityIndicator color="#fff" />
                <Text style={styles.analyzeBtnText}>  Analizando con IA...</Text>
              </View>
            ) : (
              <Text style={styles.analyzeBtnText}>
                {imagenUri ? '🔍 Analizar con IA' : 'Selecciona una imagen primero'}
              </Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.hint}>
          💡 Prototipo: el análisis usa respuestas de demostración. La versión final usa Gemini AI real.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: 24, paddingTop: 16, paddingBottom: 28 },
  backBtn: { marginBottom: 12 },
  backText: { color: 'rgba(255,255,255,0.9)', fontSize: 16 },
  headerTitle: { fontSize: 24, fontWeight: '800', color: '#fff', textAlign: 'center' },
  headerSub: { fontSize: 13, color: 'rgba(255,255,255,0.85)', textAlign: 'center', marginTop: 4 },
  body: { flex: 1, padding: 20 },
  imageArea: { height: 220, backgroundColor: Colors.surface, borderRadius: 20, overflow: 'hidden', marginBottom: 16, borderWidth: 2, borderColor: Colors.border, borderStyle: 'dashed' },
  previewImage: { width: '100%', height: '100%' },
  placeholder: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  placeholderEmoji: { fontSize: 56, marginBottom: 12 },
  placeholderText: { fontSize: 14, color: Colors.textMuted, textAlign: 'center', lineHeight: 20 },
  pickerButtons: { flexDirection: 'row', gap: 12, marginBottom: 16, justifyContent: 'center' },
  pickerBtn: { flex: 1, backgroundColor: Colors.surface, borderRadius: 14, padding: 14, alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.07, shadowRadius: 4, elevation: 2 },
  pickerBtnEmoji: { fontSize: 28, marginBottom: 4 },
  pickerBtnText: { fontSize: 13, fontWeight: '600', color: Colors.textPrimary },
  aiInfo: { backgroundColor: Colors.primary + '15', borderRadius: 12, padding: 12, marginBottom: 16 },
  aiInfoText: { fontSize: 13, color: Colors.primaryDark, textAlign: 'center' },
  analyzeBtn: { borderRadius: 14, overflow: 'hidden', marginBottom: 12 },
  analyzeBtnDisabled: { opacity: 0.5 },
  analyzeGradient: { paddingVertical: 16, alignItems: 'center' },
  analyzingRow: { flexDirection: 'row', alignItems: 'center' },
  analyzeBtnText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  hint: { textAlign: 'center', color: Colors.textMuted, fontSize: 12, fontStyle: 'italic' },
});
