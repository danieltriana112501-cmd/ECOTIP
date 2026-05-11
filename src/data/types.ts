/**
 * @file types.ts
 * @description Interfaces y tipos TypeScript utilizados en toda la aplicación Ecotip.
 *              Define la estructura de datos para usuarios, contenido, retos, mapas y comunidad.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

// ─── Tipos de residuos soportados ───────────────────────────────────────────
export type WasteCategory =
  | 'paper'
  | 'plastic'
  | 'glass'
  | 'organic'
  | 'electronic'
  | 'metal'
  | 'general';

// ─── Usuario ─────────────────────────────────────────────────────────────────
export interface User {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  points: number;
  level: number;
  badges: string[];
  completedChallenges: string[];
  recyclingLog: RecyclingEntry[];
  createdAt: string;
}

export interface RecyclingEntry {
  id: string;
  date: string;
  type: WasteCategory;
  quantity: number;
  pointsEarned: number;
  description?: string;
}

// ─── Contenido educativo ──────────────────────────────────────────────────────
export interface EducationalContent {
  id: string;
  title: string;
  category: WasteCategory;
  type: 'article' | 'tips' | 'quiz';
  content: string;
  thumbnailEmoji: string;  // Emoji representativo de la categoría
  tags: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  pointsReward: number;
  readTimeMinutes: number;
  tips?: string[];         // Lista de consejos prácticos
}

// ─── Retos ecológicos ─────────────────────────────────────────────────────────
export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly' | 'special';
  category: WasteCategory;
  pointsReward: number;
  badgeReward?: string;
  emoji: string;
  requirements: {
    action: string;
    quantity: number;
  };
  active: boolean;
  expiresInHours?: number;
}

// ─── Puntos de reciclaje en el mapa ──────────────────────────────────────────
export interface RecyclingPoint {
  id: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  categories: WasteCategory[];
  schedule: {
    days: string[];
    openTime: string;
    closeTime: string;
  };
  phone?: string;
  description?: string;
  verified: boolean;
}

// ─── Insignias / Badges ───────────────────────────────────────────────────────
export interface Badge {
  id: string;
  name: string;
  description: string;
  emoji: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  pointsRequired?: number;
  challengeRequired?: string;
  unlockedAt?: string;
}

// ─── Publicaciones de comunidad ───────────────────────────────────────────────
export interface CommunityPost {
  id: string;
  authorId: string;
  authorName: string;
  authorEmoji: string;       // Avatar emoji del autor
  title: string;
  content: string;
  tags: string[];
  likes: string[];
  commentsCount: number;
  createdAt: string;
}

// ─── Resultado del scanner de IA ─────────────────────────────────────────────
export interface ScanResult {
  category: WasteCategory | 'mixed' | 'unknown';
  confidence: number;
  itemName: string;
  recyclable: boolean;
  tips: string[];
  containerColor: string;
  explanation: string;
}

// ─── Niveles del usuario ──────────────────────────────────────────────────────
export interface UserLevel {
  level: number;
  name: string;
  minPoints: number;
  maxPoints: number;
  emoji: string;
  color: string;
}
