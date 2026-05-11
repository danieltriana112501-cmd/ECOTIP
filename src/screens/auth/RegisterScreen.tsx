/**
 * @file RegisterScreen.tsx
 * @description Pantalla de registro de nuevos usuarios en Ecotip.
 *              Valida nombre, correo y contraseña antes de crear la cuenta (mock).
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView, Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../navigation/AppNavigator';
import { useStore } from '../../store/useStore';
import { Colors } from '../../theme/colors';

type Props = { navigation: NativeStackNavigationProp<AuthStackParamList, 'Register'> };

export default function RegisterScreen({ navigation }: Props) {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [cargando, setCargando] = useState(false);
  const login = useStore(s => s.login);

  /** Valida los campos y crea la cuenta del usuario */
  const handleRegistro = async () => {
    if (!nombre.trim() || nombre.trim().length < 2) {
      Alert.alert('Error', 'Ingresa tu nombre completo (mínimo 2 caracteres)');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      Alert.alert('Error', 'Ingresa un correo electrónico válido');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
      return;
    }
    if (password !== confirmar) {
      Alert.alert('Error', 'Las contraseñas no coinciden');
      return;
    }

    setCargando(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    login(email, nombre.trim());
    setCargando(false);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
            <Text style={styles.backText}>← Volver</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Crear cuenta 🌱</Text>
          <Text style={styles.headerSub}>Únete a la comunidad Ecotip</Text>
        </LinearGradient>

        <View style={styles.form}>
          {[
            { label: 'Nombre completo', icon: '👤', value: nombre, setter: setNombre, placeholder: 'Tu nombre', type: 'default' as const },
            { label: 'Correo electrónico', icon: '📧', value: email, setter: setEmail, placeholder: 'tucorreo@ejemplo.com', type: 'email-address' as const },
          ].map(field => (
            <View style={styles.inputGroup} key={field.label}>
              <Text style={styles.inputLabel}>{field.label}</Text>
              <View style={styles.inputContainer}>
                <Text style={styles.inputIcon}>{field.icon}</Text>
                <TextInput
                  style={styles.input}
                  value={field.value}
                  onChangeText={field.setter}
                  placeholder={field.placeholder}
                  placeholderTextColor={Colors.textMuted}
                  keyboardType={field.type}
                  autoCapitalize={field.type === 'email-address' ? 'none' : 'words'}
                  autoCorrect={false}
                />
              </View>
            </View>
          ))}

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Contraseña</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                placeholder="Mínimo 6 caracteres"
                placeholderTextColor={Colors.textMuted}
                secureTextEntry
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Confirmar contraseña</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>🔐</Text>
              <TextInput
                style={styles.input}
                value={confirmar}
                onChangeText={setConfirmar}
                placeholder="Repite tu contraseña"
                placeholderTextColor={Colors.textMuted}
                secureTextEntry
              />
            </View>
          </View>

          <TouchableOpacity
            style={[styles.registerButton, cargando && { opacity: 0.7 }]}
            onPress={handleRegistro}
            disabled={cargando}
          >
            <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.buttonGradient}>
              <Text style={styles.buttonText}>{cargando ? 'Creando cuenta...' : 'Crear cuenta 🚀'}</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>¿Ya tienes cuenta? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>Inicia sesión</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 60, paddingBottom: 40, paddingHorizontal: 24 },
  backBtn: { marginBottom: 16 },
  backText: { color: 'rgba(255,255,255,0.9)', fontSize: 16 },
  headerTitle: { fontSize: 28, fontWeight: '800', color: '#fff' },
  headerSub: { fontSize: 15, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  form: { flex: 1, backgroundColor: Colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -20, padding: 28 },
  inputGroup: { marginBottom: 14 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary, marginBottom: 8 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.background, borderRadius: 12, borderWidth: 1.5, borderColor: Colors.border, paddingHorizontal: 14 },
  inputIcon: { fontSize: 18, marginRight: 8 },
  input: { flex: 1, paddingVertical: 14, fontSize: 16, color: Colors.textPrimary },
  registerButton: { marginTop: 20, borderRadius: 14, overflow: 'hidden' },
  buttonGradient: { paddingVertical: 16, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  loginContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  loginText: { color: Colors.textSecondary, fontSize: 15 },
  loginLink: { color: Colors.primary, fontWeight: '700', fontSize: 15 },
});
