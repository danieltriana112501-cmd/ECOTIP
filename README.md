# Ecotip 🌱 — Aplicación Móvil de Reciclaje

**Proyecto de Grado — UNAD | Curso 202016907**

> Aplicación móvil educativa e interactiva para promover la conciencia ambiental y mejorar las prácticas de reciclaje en Fusagasugá, Cundinamarca, Colombia.

**Autores:**
- Karen Natalia Martínez Romero
- Daniel Andrés Triana Ramírez

---

## 📱 Capturas de pantalla

| Splash | Onboarding | Home | Mapa |
|--------|-----------|------|------|
| ♻️ Logo animado | 3 slides informativos | Dashboard con puntos | Puntos de Fusagasugá |

---

## 🚀 Instalación y ejecución

### Requisitos previos
- [Node.js v20+](https://nodejs.org) (LTS recomendado)
- [Expo Go](https://expo.dev/go) en tu celular (iOS o Android)

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/[usuario]/ecotip.git
cd ecotip

# 2. Instalar dependencias
npm install

# 3. Iniciar la app
npx expo start

# 4. Escanear el código QR con Expo Go en tu celular
```

> 💡 **No necesitas Firebase ni ninguna cuenta** para correr el prototipo. Todos los datos son locales.

---

## 🗂️ Estructura del proyecto

```
ecotip/
├── App.tsx                        # Componente raíz
├── app.json                       # Configuración de Expo
├── src/
│   ├── data/
│   │   ├── types.ts               # Interfaces TypeScript de todos los modelos
│   │   └── mockData.ts            # Datos de ejemplo (puntos de reciclaje, retos, etc.)
│   ├── navigation/
│   │   └── AppNavigator.tsx       # Navegación: AuthStack + MainTabs + RootStack
│   ├── screens/
│   │   ├── auth/                  # Login, Register, Onboarding, Splash
│   │   ├── home/                  # Dashboard principal
│   │   ├── education/             # Módulo educativo (lista + detalle)
│   │   ├── map/                   # Mapa GPS con puntos de reciclaje
│   │   ├── challenges/            # Retos, Badges, Leaderboard
│   │   ├── scanner/               # Escáner IA + resultado
│   │   ├── profile/               # Perfil + historial de actividades
│   │   └── community/             # Feed de comunidad
│   ├── store/
│   │   └── useStore.ts            # Estado global (Zustand) + AsyncStorage
│   └── theme/
│       ├── colors.ts              # Paleta de colores de la app
│       ├── typography.ts          # Tamaños y pesos de fuente
│       └── spacing.ts             # Espaciado y sombras
```

---

## 🗺️ Flujos de navegación

```
Sin sesión:    Splash → Onboarding → Login / Register
Con sesión:    Home ↔ Aprender ↔ Mapa ↔ Retos ↔ Perfil
Modales:       Home → [FAB] → Scanner → ScanResult
Stacks:        Retos → Badges / Leaderboard
               Perfil → Comunidad
               Aprender → EducationDetail
```

---

## 📊 Pantallas implementadas

| Pantalla | Objetivo | Estado |
|----------|----------|--------|
| SplashScreen | Animación de inicio | ✅ |
| OnboardingScreen | 3 slides de bienvenida | ✅ |
| LoginScreen | Autenticación (mock) | ✅ |
| RegisterScreen | Registro de usuario | ✅ |
| HomeScreen | Dashboard con puntos y reto del día | ✅ |
| EducationScreen | Lista de 6 categorías de residuos | ✅ |
| EducationDetailScreen | Artículo completo con tips | ✅ |
| MapScreen | Mapa GPS + 6 puntos en Fusagasugá | ✅ |
| ChallengesScreen | Retos diarios, semanales, especiales | ✅ |
| BadgesScreen | Colección de 8 insignias | ✅ |
| LeaderboardScreen | Top 10 usuarios por puntos | ✅ |
| ScannerScreen | Cámara/galería + análisis mock | ✅ |
| ScanResultScreen | Resultado con consejos de reciclaje | ✅ |
| ProfileScreen | Perfil + historial + registrar actividad | ✅ |
| CommunityScreen | Feed de posts + crear publicación | ✅ |

---

## 🔮 Roadmap — Fase 2 (Firebase)

Para conectar la app a Firebase real, necesitarás:

1. Crear un proyecto en [Firebase Console](https://console.firebase.google.com)
2. Activar **Authentication → Email/Password**
3. Crear **Firestore Database**
4. Copiar las credenciales a `.env` (ver `.env.example`)
5. Reemplazar el store de Zustand con llamadas a Firebase

```bash
# Instalar Firebase cuando estés listo
npm install firebase
```

---

## 🤝 Contribuir

Ver [CONTRIBUTING.md](./CONTRIBUTING.md) para la guía de trabajo en equipo.

---

## 📄 Licencia

Proyecto académico — UNAD, Colombia, 2024.
