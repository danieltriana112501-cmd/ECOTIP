# Guía de Contribución — Ecotip

**Autores:** Karen Natalia Martínez Romero · Daniel Andrés Triana Ramírez

---

## 🌿 Cómo dividir el trabajo (sugerencia)

| Módulo | Responsable sugerido |
|--------|---------------------|
| Auth (Login, Register, Onboarding) | Daniel |
| Home Dashboard | Karen |
| Módulo Educativo | Karen |
| Mapa + GPS | Daniel |
| Gamificación (Retos, Badges, Leaderboard) | Daniel |
| Scanner IA | Karen |
| Perfil + Historial | Karen |
| Comunidad | Daniel |

---

## 🌿 Nomenclatura de ramas Git

```bash
# Para nuevas funcionalidades
git checkout -b feature/nombre-de-la-pantalla

# Ejemplos:
git checkout -b feature/pantalla-mapa
git checkout -b feature/integracion-firebase
git checkout -b feature/scanner-gemini-real

# Para correcciones
git checkout -b fix/nombre-del-error
```

---

## 📝 Formato de commits

Usar el estándar **Conventional Commits**:

```
tipo: descripción corta en español

Ejemplos:
feat: agregar pantalla de mapa con GPS
fix: corregir navegación al presionar back en onboarding
docs: actualizar README con instrucciones de Firebase
style: ajustar colores del leaderboard
refactor: extraer componente de tarjeta educativa
```

---

## 📁 Dónde agregar nuevos archivos

| ¿Qué es? | ¿Dónde va? |
|----------|-----------|
| Nueva pantalla | `src/screens/[modulo]/NombreScreen.tsx` |
| Componente reutilizable | `src/components/ui/NombreComponent.tsx` |
| Nuevo tipo de dato | `src/data/types.ts` |
| Datos de prueba | `src/data/mockData.ts` |
| Función utilitaria | `src/utils/nombre.ts` |

---

## 📋 Estándar de documentación

**Cada archivo nuevo debe tener este encabezado:**
```typescript
/**
 * @file NombreArchivo.tsx
 * @description Descripción breve de qué hace este archivo
 * @authors Karen Natalia Martínez Romero, Daniel Andrés Triana Ramírez
 * @institution UNAD — Proyecto de Grado 202016907
 */
```

**Cada función importante debe tener JSDoc:**
```typescript
/**
 * Descripción de qué hace la función
 * @param parametro - Descripción del parámetro
 * @returns Descripción de lo que retorna
 */
```
