/**
 * @file AppNavigator.tsx
 * @description Configuración principal de navegación de Ecotip.
 *              Maneja la transición entre el flujo de autenticación y las pantallas principales.
 *              Usa React Navigation con Stack Navigator y Bottom Tab Navigator.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

import { useStore } from '../store/useStore';
import { Colors } from '../theme/colors';

// ── Pantallas de autenticación
import SplashScreen from '../screens/auth/SplashScreen';
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

// ── Pantallas principales
import HomeScreen from '../screens/home/HomeScreen';
import EducationScreen from '../screens/education/EducationScreen';
import EducationDetailScreen from '../screens/education/EducationDetailScreen';
import MapScreen from '../screens/map/MapScreen';
import ChallengesScreen from '../screens/challenges/ChallengesScreen';
import BadgesScreen from '../screens/challenges/BadgesScreen';
import LeaderboardScreen from '../screens/challenges/LeaderboardScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import CommunityScreen from '../screens/community/CommunityScreen';
import ScannerScreen from '../screens/scanner/ScannerScreen';
import ScanResultScreen from '../screens/scanner/ScanResultScreen';

// ── Tipos de navegación
export type AuthStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
};

export type MainTabParamList = {
  Inicio: undefined;
  Aprender: undefined;
  Mapa: undefined;
  Retos: undefined;
  Perfil: undefined;
};

export type RootStackParamList = {
  MainTabs: undefined;
  EducationDetail: { contentId: string };
  Scanner: undefined;
  ScanResult: { result: object };
  Badges: undefined;
  Leaderboard: undefined;
  Community: undefined;
};

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();
const RootStack = createNativeStackNavigator<RootStackParamList>();

/** Iconos de texto para las tabs (sin dependencia de icon library) */
const TAB_ICONS: Record<string, string> = {
  Inicio: '🏠',
  Aprender: '📚',
  Mapa: '🗺️',
  Retos: '🏆',
  Perfil: '👤',
};

/** Navegador de tabs principal (pantallas con sesión iniciada) */
function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIcon: ({ focused }) => (
          <Text style={[styles.tabIcon, focused && styles.tabIconActive]}>
            {TAB_ICONS[route.name]}
          </Text>
        ),
      })}
    >
      <Tab.Screen name="Inicio"   component={HomeScreen} />
      <Tab.Screen name="Aprender" component={EducationScreen} />
      <Tab.Screen name="Mapa"     component={MapScreen} />
      <Tab.Screen name="Retos"    component={ChallengesScreen} />
      <Tab.Screen name="Perfil"   component={ProfileScreen} />
    </Tab.Navigator>
  );
}

/** Stack raíz para pantallas sobre el flujo principal */
function MainStack() {
  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="MainTabs"        component={MainTabs} />
      <RootStack.Screen name="EducationDetail" component={EducationDetailScreen} />
      <RootStack.Screen name="Scanner"         component={ScannerScreen}
        options={{ presentation: 'modal' }} />
      <RootStack.Screen name="ScanResult"      component={ScanResultScreen} />
      <RootStack.Screen name="Badges"          component={BadgesScreen} />
      <RootStack.Screen name="Leaderboard"     component={LeaderboardScreen} />
      <RootStack.Screen name="Community"       component={CommunityScreen} />
    </RootStack.Navigator>
  );
}

/** Navegador de autenticación (sin sesión) */
function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Splash"      component={SplashScreen} />
      <AuthStack.Screen name="Onboarding"  component={OnboardingScreen} />
      <AuthStack.Screen name="Login"       component={LoginScreen} />
      <AuthStack.Screen name="Register"    component={RegisterScreen} />
    </AuthStack.Navigator>
  );
}

/** Navegador raíz: decide entre auth o app principal según sesión */
export default function AppNavigator() {
  const isAuthenticated = useStore(s => s.isAuthenticated);

  return (
    <NavigationContainer>
      {isAuthenticated ? <MainStack /> : <AuthNavigator />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.surface,
    borderTopColor: Colors.border,
    borderTopWidth: 1,
    paddingBottom: 8,
    paddingTop: 4,
    height: 65,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  tabIcon: {
    fontSize: 22,
    opacity: 0.5,
  },
  tabIconActive: {
    opacity: 1,
  },
});
