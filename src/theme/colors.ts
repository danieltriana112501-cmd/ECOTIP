/**
 * @file colors.ts
 * @description Paleta de colores principal de Ecotip.
 *              Define los colores usados en toda la aplicación para mantener consistencia visual.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

export const Colors = {
  // Colores primarios (Natureza - Verde Hoja Vibrante)
  primary: '#10B981',       
  primaryLight: '#34D399',  
  primaryDark: '#059669',   

  // Colores secundarios (Tierra Claro / Mostaza)
  secondary: '#F59E0B',     
  secondaryLight: '#FBBF24',
  secondaryDark: '#D97706',

  // Fondos (Blanco Hueso suave)
  background: '#FAFAFA',    
  surface: '#FFFFFF',       
  surfaceDark: '#F3F4F6',   

  // Texto
  textPrimary: '#1F2937',   
  textSecondary: '#4B5563', 
  textLight: '#FFFFFF',     
  textMuted: '#9CA3AF',

  // Categorías de residuos (colores estándar de contenedores)
  paper: '#2196F3',         // Azul — papel y cartón
  plastic: '#FFEB3B',       // Amarillo — plástico
  glass: '#4CAF50',         // Verde — vidrio
  organic: '#795548',       // Café — orgánicos
  electronic: '#9C27B0',    // Morado — electrónicos
  metal: '#607D8B',         // Gris azulado — metales

  // Estados
  success: '#43A047',
  warning: '#FFA726',
  error: '#EF5350',
  info: '#29B6F6',

  // Rareza de insignias
  common: '#78909C',
  rare: '#2196F3',
  epic: '#9C27B0',
  legendary: '#FF8F00',

  // Bordes y divisores
  border: '#C8E6C9',
  divider: '#E0E0E0',

  // Gradientes (usados con LinearGradient)
  gradientStart: '#10B981',
  gradientEnd: '#34D399',
  gradientGold: '#F59E0B',
  gradientGoldEnd: '#FCD34D',
};

/** Mapa de colores para cada categoría de residuo */
export const CategoryColors: Record<string, string> = {
  paper: Colors.paper,
  plastic: Colors.plastic,
  glass: Colors.glass,
  organic: Colors.organic,
  electronic: Colors.electronic,
  metal: Colors.metal,
  general: Colors.primaryLight,
};

/** Mapa de colores de contenedores de reciclaje (Colombia) */
export const ContainerColors: Record<string, string> = {
  azul: '#2196F3',
  verde: '#4CAF50',
  gris: '#9E9E9E',
  naranja: '#FF9800',
  rojo: '#F44336',
};
