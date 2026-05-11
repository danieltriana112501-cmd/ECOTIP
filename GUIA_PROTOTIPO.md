# 📱 Guía de Uso del Prototipo Ecotip
### TRL5 — Universidad Nacional Abierta y a Distancia (UNAD)
**Autores:** Karen Natalia Martínez Romero · Daniel Andrés Triana Ramírez  
**Curso:** Proyecto de Grado 202016907  
**Fecha:** Mayo 2026

---

## ¿Qué es Ecotip?

**Ecotip** es una aplicación móvil educativa e interactiva para promover el reciclaje y la gestión correcta de residuos sólidos en la comunidad de **Fusagasugá, Cundinamarca, Colombia**.

Este documento explica cómo acceder y navegar el prototipo funcional.

---

## 🌐 Acceder al Prototipo (Versión Web)

> Abra el siguiente enlace en cualquier navegador (Chrome, Firefox, Edge, Safari):

### 🔗 URL del prototipo:
```
[URL pendiente — ver sección "Despliegue en Netlify"]
```

**No se requiere instalación.** Funciona directamente en el navegador del computador o celular.

---

## 📲 Acceder en Celular (App Móvil Real)

Para una experiencia completa con **mapa GPS interactivo**, instale la app **Expo Go**:

| Plataforma | Enlace |
|-----------|--------|
| 📦 Android | [Google Play — Expo Go](https://play.google.com/store/apps/details?id=host.exp.exponent) |
| 🍎 iOS | [App Store — Expo Go](https://apps.apple.com/app/expo-go/id982107779) |

Una vez instalada, escanee el código QR que el desarrollador le comparta desde el terminal.

---

## 🔐 Inicio de Sesión (Prototipo Mock)

> Este prototipo usa autenticación simulada. **No se requieren credenciales reales.**

| Campo | Qué ingresar |
|-------|-------------|
| **Correo** | Cualquier correo válido con `@` y `.` (ej: `karen@unad.edu.co`) |
| **Contraseña** | Cualquier contraseña de **mínimo 6 caracteres** (ej: `123456`) |

> 💡 El nombre de usuario se genera automáticamente a partir del correo ingresado.

---

## 🗺️ Módulos del Prototipo

### 🏠 1. Inicio (Dashboard)
- Visualiza tus **puntos acumulados** y tu **nivel de reciclador**.
- Muestra el **reto del día** activo.
- Accesos rápidos a todos los módulos.

### 📚 2. Aprender
- Contenido educativo organizado por **categorías de residuos**: Papel, Plástico, Vidrio, Orgánicos, Electrónicos y Metal.
- Al leer un artículo completo, se **ganan puntos** automáticamente.
- **Cómo navegar:** Toca una categoría → Lee el artículo → Presiona "¡Leí el artículo completo!".

### 🗺️ 3. Mapa de Reciclaje
- Muestra los **6 puntos de recolección verificados** de Fusagasugá.
- Incluye dirección, horarios y tipos de residuos aceptados.
- Botón **"Ver en Google Maps"** para obtener indicaciones.
- *En versión móvil: muestra mapa interactivo con GPS real.*

### 🏆 4. Retos Ecológicos
- Lista de retos **Diarios**, **Semanales** y **Especiales**.
- Al completar un reto, presiona el botón y confirma la acción.
- Recompensas: **puntos** y/o **insignias (badges)**.
- Accesos rápidos a **Clasificación** y **Mis Badges**.

### 📷 5. Scanner IA *(En desarrollo Fase 2)*
- Simula el escaneo de residuos con Gemini AI.
- En la versión actual muestra un resultado de ejemplo.
- *Fase 2: usará la cámara real del dispositivo.*

### 👤 6. Perfil
- Muestra nombre, nivel, puntos y badges obtenidos.
- **Registrar actividad:** Añade manualmente una actividad de reciclaje (tipo + cantidad) para ganar puntos.
- **Historial:** Registro cronológico de actividades.
- Botón **"Cerrar sesión"**.

---

## 🎮 Sistema de Gamificación

| Acción | Puntos |
|--------|--------|
| Leer un artículo educativo | +10 pts |
| Completar un reto diario | +30 pts |
| Completar un reto semanal | +75 pts |
| Registrar actividad de reciclaje | +10 pts por unidad |

### Niveles de usuario:
| Nivel | Nombre | Puntos |
|-------|--------|--------|
| 1 | Reciclador Novato | 0 – 99 |
| 2 | Aprendiz Verde | 100 – 249 |
| 3 | Guardián del Reciclaje | 250 – 499 |
| 4 | Eco Defensor | 500 – 999 |
| 5 | Maestro Ecotip | 1000+ |

---

## ⚙️ Limitaciones del Prototipo TRL5

> Estas limitaciones son esperadas en la Fase 1 del desarrollo:

| Característica | Estado |
|---------------|--------|
| Autenticación real (Firebase) | 🔜 Fase 2 |
| Base de datos en la nube | 🔜 Fase 2 |
| Scanner con cámara real | 🔜 Fase 2 |
| Notificaciones push | 🔜 Fase 2 |
| Mapa GPS (solo en app móvil) | ✅ Disponible en Expo Go |
| Contenido educativo | ✅ Funcional (datos de ejemplo) |
| Sistema de puntos | ✅ Funcional (almacenamiento local) |
| Comunidad / Feed | ✅ Funcional (datos locales) |

> **Nota:** Al cerrar el navegador, los datos de sesión se reinician. Esto es esperado en el prototipo mock.

---

## 🛠️ Para Desarrolladores: Ejecutar Localmente

**Requisitos previos:**
- Node.js 20 LTS ([descargar](https://nodejs.org))
- npm (incluido con Node.js)

```bash
# 1. Clonar el repositorio
git clone https://github.com/[usuario]/ecotip.git
cd ecotip

# 2. Instalar dependencias
npm install

# 3. Ejecutar en modo web (navegador)
npx expo start --web

# 4. Abrir en: http://localhost:8081
```

**Para ver en celular (app nativa con mapa GPS):**
```bash
npx expo start
# Escanear el QR con la app Expo Go
```

---

## 📁 Estructura del Código

```
ecotip/
├── App.tsx                    # Raíz de la app (carga fuentes)
├── src/
│   ├── screens/               # Pantallas de la app
│   │   ├── auth/              # Login, Registro, Onboarding
│   │   ├── home/              # Dashboard principal
│   │   ├── education/         # Módulo educativo
│   │   ├── map/               # Mapa de puntos de reciclaje
│   │   ├── challenges/        # Retos, Badges, Leaderboard
│   │   ├── scanner/           # Escáner IA
│   │   ├── profile/           # Perfil de usuario
│   │   └── community/         # Feed de comunidad
│   ├── theme/                 # Colores (Natureza), tipografía (Quicksand)
│   ├── data/                  # Datos de ejemplo (mock)
│   ├── store/                 # Estado global (Zustand)
│   └── navigation/            # Navegación (React Navigation)
```

---

## 📞 Contacto

| Integrante | Correo |
|-----------|--------|
| Karen Natalia Martínez Romero | karen.martinez@unad.edu.co |
| Daniel Andrés Triana Ramírez | daniel.triana@unad.edu.co |

**Director de proyecto:** Consultar con el director asignado por la UNAD.
