/**
 * @file useStore.ts
 * @description Store global de Zustand para Ecotip.
 *              Maneja el estado del usuario, progreso, retos completados y contenido educativo.
 *              Persiste el estado en AsyncStorage para que se conserve al cerrar la app.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { User, RecyclingEntry, WasteCategory, CommunityPost } from '../data/types';
import { COMMUNITY_POSTS, USER_LEVELS, BADGES } from '../data/mockData';

// ─── Estado del store ─────────────────────────────────────────────────────────
interface EcotipStore {
  // Estado de autenticación
  isAuthenticated: boolean;
  user: User | null;
  hasCompletedOnboarding: boolean;

  // Contenido de la app
  communityPosts: CommunityPost[];
  completedEducation: string[];   // IDs de contenidos educativos leídos
  completedChallenges: string[];  // IDs de retos completados

  // Acciones de autenticación
  login: (email: string, name: string) => void;
  logout: () => void;
  setOnboardingComplete: () => void;

  // Acciones del usuario
  addPoints: (points: number) => void;
  logRecyclingActivity: (type: WasteCategory, quantity: number, description?: string) => void;
  completeEducation: (contentId: string, points: number) => void;
  completeChallenge: (challengeId: string, points: number, badgeId?: string) => void;
  earnBadge: (badgeId: string) => void;

  // Acciones de comunidad
  addCommunityPost: (title: string, content: string, tags: string[]) => void;
  toggleLikePost: (postId: string) => void;

  // Persistencia
  loadFromStorage: () => Promise<void>;
  saveToStorage: () => Promise<void>;
}

/** Calcula el nivel del usuario según sus puntos */
function calcularNivel(points: number): number {
  const level = USER_LEVELS.find(l => points >= l.minPoints && points <= l.maxPoints);
  return level?.level ?? 6;
}

/** Genera un ID único simple */
function generarId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// ─── Creación del store con Zustand ──────────────────────────────────────────
export const useStore = create<EcotipStore>((set, get) => ({
  // Estado inicial
  isAuthenticated: false,
  user: null,
  hasCompletedOnboarding: false,
  communityPosts: COMMUNITY_POSTS,
  completedEducation: [],
  completedChallenges: [],

  // ── Autenticación ──────────────────────────────────────────────────────────
  login: (email, name) => {
    const nuevoUsuario: User = {
      uid: generarId(),
      email,
      displayName: name,
      points: 0,
      level: 1,
      badges: [],
      completedChallenges: [],
      recyclingLog: [],
      createdAt: new Date().toISOString(),
    };
    set({ isAuthenticated: true, user: nuevoUsuario });
    get().saveToStorage();
  },

  logout: () => {
    set({
      isAuthenticated: false,
      user: null,
      completedEducation: [],
      completedChallenges: [],
      communityPosts: COMMUNITY_POSTS,
    });
    // Limpiar todos los datos del storage
    AsyncStorage.multiRemove(['ecotip_user', 'ecotip_education', 'ecotip_challenges']);
  },

  setOnboardingComplete: () => {
    set({ hasCompletedOnboarding: true });
    AsyncStorage.setItem('ecotip_onboarding', 'true');
  },

  // ── Acciones del usuario ───────────────────────────────────────────────────
  addPoints: (points) => {
    const { user } = get();
    if (!user) return;
    const newPoints = user.points + points;
    const newLevel = calcularNivel(newPoints);

    // Verificar si ganó badges por puntos
    const newBadges = [...user.badges];
    BADGES.forEach(badge => {
      if (badge.pointsRequired && newPoints >= badge.pointsRequired && !newBadges.includes(badge.id)) {
        newBadges.push(badge.id);
      }
    });

    set({ user: { ...user, points: newPoints, level: newLevel, badges: newBadges } });
    get().saveToStorage();
  },

  logRecyclingActivity: (type, quantity, description) => {
    const { user } = get();
    if (!user) return;
    const entrada: RecyclingEntry = {
      id: generarId(),
      date: new Date().toISOString(),
      type,
      quantity,
      pointsEarned: quantity * 10,
      description,
    };
    const updatedUser = {
      ...user,
      recyclingLog: [entrada, ...user.recyclingLog],
    };
    set({ user: updatedUser });
    get().addPoints(entrada.pointsEarned);
  },

  completeEducation: (contentId, points) => {
    const { completedEducation } = get();
    if (completedEducation.includes(contentId)) return;
    set({ completedEducation: [...completedEducation, contentId] });
    get().addPoints(points);
    get().saveToStorage();
  },

  completeChallenge: (challengeId, points, badgeId) => {
    const { completedChallenges } = get();
    if (completedChallenges.includes(challengeId)) return;
    set({ completedChallenges: [...completedChallenges, challengeId] });
    get().addPoints(points);
    if (badgeId) get().earnBadge(badgeId);
    get().saveToStorage();
  },

  earnBadge: (badgeId) => {
    const { user } = get();
    if (!user || user.badges.includes(badgeId)) return;
    set({ user: { ...user, badges: [...user.badges, badgeId] } });
    get().saveToStorage();
  },

  // ── Acciones de comunidad ──────────────────────────────────────────────────
  addCommunityPost: (title, content, tags) => {
    const { user, communityPosts } = get();
    if (!user) return;
    const nuevaPublicacion: CommunityPost = {
      id: generarId(),
      authorId: user.uid,
      authorName: user.displayName,
      authorEmoji: '😊',
      title,
      content,
      tags,
      likes: [],
      commentsCount: 0,
      createdAt: new Date().toISOString(),
    };
    set({ communityPosts: [nuevaPublicacion, ...communityPosts] });
  },

  toggleLikePost: (postId) => {
    const { user, communityPosts } = get();
    if (!user) return;
    const updatedPosts = communityPosts.map(post => {
      if (post.id !== postId) return post;
      const yaLikeado = post.likes.includes(user.uid);
      return {
        ...post,
        likes: yaLikeado
          ? post.likes.filter(id => id !== user.uid)
          : [...post.likes, user.uid],
      };
    });
    set({ communityPosts: updatedPosts });
  },

  // ── Persistencia con AsyncStorage ─────────────────────────────────────────
  saveToStorage: async () => {
    const { user, completedEducation, completedChallenges } = get();
    try {
      await AsyncStorage.setItem('ecotip_user', JSON.stringify(user));
      await AsyncStorage.setItem('ecotip_education', JSON.stringify(completedEducation));
      await AsyncStorage.setItem('ecotip_challenges', JSON.stringify(completedChallenges));
    } catch (e) {
      console.warn('Error al guardar en AsyncStorage:', e);
    }
  },

  loadFromStorage: async () => {
    try {
      const userJson = await AsyncStorage.getItem('ecotip_user');
      const educationJson = await AsyncStorage.getItem('ecotip_education');
      const challengesJson = await AsyncStorage.getItem('ecotip_challenges');
      const onboarding = await AsyncStorage.getItem('ecotip_onboarding');

      if (userJson) {
        set({
          user: JSON.parse(userJson),
          isAuthenticated: true,
          completedEducation: educationJson ? JSON.parse(educationJson) : [],
          completedChallenges: challengesJson ? JSON.parse(challengesJson) : [],
          hasCompletedOnboarding: onboarding === 'true',
        });
      } else if (onboarding === 'true') {
        set({ hasCompletedOnboarding: true });
      }
    } catch (e) {
      console.warn('Error al cargar desde AsyncStorage:', e);
    }
  },
}));
