/**
 * @file typography.ts
 * @description Configuración tipográfica de Ecotip.
 *              Define tamaños de fuente, pesos y familias tipográficas usadas en la app.
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */

import { StyleSheet } from 'react-native';

/** Tamaños de fuente estándar (en puntos) */
export const FontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  base: 16,
  lg: 18,
  xl: 22,
  '2xl': 26,
  '3xl': 32,
  '4xl': 40,
};

/** Pesos de fuente disponibles */
export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semiBold: '600' as const,
  bold: '700' as const,
  extraBold: '800' as const,
};

/** Mapeo de familia tipográfica Quicksand */
export const FontFamily = {
  regular: 'Quicksand_400Regular',
  medium: 'Quicksand_500Medium',
  semiBold: 'Quicksand_600SemiBold',
  bold: 'Quicksand_700Bold',
};

/** Estilos de texto reutilizables */
export const Typography = StyleSheet.create({
  h1: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize['3xl'],
    lineHeight: 40,
  },
  h2: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize['2xl'],
    lineHeight: 34,
  },
  h3: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.xl,
    lineHeight: 28,
  },
  h4: {
    fontFamily: FontFamily.semiBold,
    fontSize: FontSize.lg,
    lineHeight: 24,
  },
  body: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.base,
    lineHeight: 24,
  },
  bodySmall: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.sm,
    lineHeight: 20,
  },
  caption: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.xs,
    lineHeight: 16,
  },
  label: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.sm,
    lineHeight: 20,
  },
  button: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.base,
    lineHeight: 20,
  },
});
