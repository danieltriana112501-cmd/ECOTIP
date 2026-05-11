/**
 * @file LoginScreen.tsx
 * @description Pantalla de inicio de sesión de Ecotip.
 *              Autenticación simulada (mock): cualquier correo válido y contraseña
 *              de al menos 6 caracteres permite el acceso.
 *              Los errores se muestran inline (sin Alert) para compatibilidad web.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TextInput, TouchableOpacity,
  KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../../navigation/AppNavigator';
import { useStore } from '../../store/useStore';
import { Colors } from '../../theme/colors';

type Props = { navigation: NativeStackNavigationProp<AuthStackParamList, 'Login'> };

export default function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);
  const [verContrasena, setVerContrasena] = useState(false);
  const [error, setError] = useState('');           // Error inline visible
  const login = useStore(s => s.login);

  /**
   * Valida y procesa el inicio de sesión (mock).
   * Errores mostrados inline (no Alert) para compatibilidad web+móvil.
   * En la versión con Firebase, aquí se llamaría a signInWithEmailAndPassword.
   */
  const handleLogin = async () => {
    setError('');

    if (!email.trim()) {
      setError('⚠️ Ingresa tu correo electrónico');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError('⚠️ El correo no tiene un formato válido (ej: nombre@correo.com)');
      return;
    }
    if (password.length < 6) {
      setError('⚠️ La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setCargando(true);
    // Simular delay de red (reemplazar con Firebase Auth en Fase 2)
    await new Promise(resolve => setTimeout(resolve, 900));
    const nombreUsuario = email.split('@')[0]
      .replace(/[._-]/g, ' ')
      .replace(/\b\w/g, l => l.toUpperCase()); // capitalizar palabras
    login(email, nombreUsuario);
    setCargando(false);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">

        {/* Header con gradiente oscuro para contraste con el emoji verde */}
        <LinearGradient colors={['#064E3B', '#065F46']} style={styles.header}>
          <View style={styles.logoBubble}>
            <Text style={styles.logoEmoji}>♻️</Text>
          </View>
          <Text style={styles.logoTitle}>Ecotip</Text>
          <Text style={styles.logoSub}>Recicla · Aprende · Transforma</Text>
        </LinearGradient>

        {/* Formulario */}
        <View style={styles.form}>
          <Text style={styles.formTitle}>Iniciar sesión</Text>
          <Text style={styles.formSubtitle}>Bienvenido de nuevo 👋</Text>

          {/* Error inline */}
          {!!error && (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          )}

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Correo electrónico</Text>
            <View style={[styles.inputContainer, !!error && email && !email.includes('@') && styles.inputError]}>
              <Text style={styles.inputIcon}>📧</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={v => { setEmail(v); setError(''); }}
                placeholder="tucorreo@ejemplo.com"
                placeholderTextColor={Colors.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Contraseña</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>🔒</Text>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={v => { setPassword(v); setError(''); }}
                placeholder="Mínimo 6 caracteres"
                placeholderTextColor={Colors.textMuted}
                secureTextEntry={!verContrasena}
              />
              <TouchableOpacity onPress={() => setVerContrasena(!verContrasena)}>
                <Text style={styles.inputIcon}>{verContrasena ? '🙈' : '👁️'}</Text>
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity
            style={[styles.loginButton, cargando && styles.loginButtonDisabled]}
            onPress={handleLogin}
            disabled={cargando}
          >
            <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.loginGradient}>
              <Text style={styles.loginText}>{cargando ? 'Ingresando...' : 'Ingresar 🚀'}</Text>
            </LinearGradient>
          </TouchableOpacity>

          <View style={styles.registerContainer}>
            <Text style={styles.registerText}>¿No tienes cuenta? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.registerLink}>Regístrate aquí</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.hintBox}>
            <Text style={styles.hintText}>
              💡 Prototipo: ingresa <Text style={styles.hintBold}>cualquier correo válido</Text> y una contraseña de mín. 6 caracteres
            </Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: 72, paddingBottom: 48, alignItems: 'center' },
  logoBubble: { width: 88, height: 88, borderRadius: 44, backgroundColor: 'rgba(255,255,255,0.15)', justifyContent: 'center', alignItems: 'center', marginBottom: 4 },
  logoEmoji: { fontSize: 52 },
  logoTitle: { fontSize: 38, fontWeight: '800', color: '#fff', marginTop: 8 },
  logoSub: { fontSize: 14, color: 'rgba(255,255,255,0.75)', marginTop: 4, letterSpacing: 0.5 },
  form: { flex: 1, backgroundColor: Colors.surface, borderTopLeftRadius: 28, borderTopRightRadius: 28, marginTop: -24, padding: 28, paddingBottom: 48 },
  formTitle: { fontSize: 26, fontWeight: '800', color: Colors.textPrimary, marginBottom: 4 },
  formSubtitle: { fontSize: 15, color: Colors.textSecondary, marginBottom: 24 },
  // Error inline
  errorBox: { backgroundColor: '#FEF2F2', borderRadius: 10, padding: 12, marginBottom: 16, borderWidth: 1, borderColor: '#FECACA' },
  errorText: { color: '#DC2626', fontSize: 14, fontWeight: '500' },
  // Inputs
  inputGroup: { marginBottom: 16 },
  inputLabel: { fontSize: 14, fontWeight: '600', color: Colors.textPrimary, marginBottom: 8 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.background, borderRadius: 12, borderWidth: 1.5, borderColor: Colors.border, paddingHorizontal: 14 },
  inputError: { borderColor: '#FECACA' },
  inputIcon: { fontSize: 18, marginRight: 8 },
  input: { flex: 1, paddingVertical: 14, fontSize: 16, color: Colors.textPrimary, outlineStyle: 'none' } as any,
  // Botón
  loginButton: { marginTop: 24, borderRadius: 14, overflow: 'hidden' },
  loginButtonDisabled: { opacity: 0.7 },
  loginGradient: { paddingVertical: 16, alignItems: 'center' },
  loginText: { color: '#fff', fontSize: 17, fontWeight: '700' },
  // Registro
  registerContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  registerText: { color: Colors.textSecondary, fontSize: 15 },
  registerLink: { color: Colors.primary, fontWeight: '700', fontSize: 15 },
  // Hint
  hintBox: { marginTop: 28, backgroundColor: Colors.background, borderRadius: 12, padding: 14 },
  hintText: { textAlign: 'center', color: Colors.textMuted, fontSize: 13, lineHeight: 20 },
  hintBold: { color: Colors.primary, fontWeight: '600' },
});
