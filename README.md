# Hardware Match

Una aplicación web estilo Tinder para aprender sobre memorias de hardware de forma interactiva y divertida.

## 🚀 Características

- **Swipe interactivo**: Desliza tarjetas para descubrir diferentes tipos de memoria
- **Sistema de favoritos**: Guarda las memorias que más te interesan con Super Like
- **Comparador**: Compara especificaciones técnicas entre diferentes memorias
- **Explorador**: Busca y filtra por tipo, fabricante, año y especificaciones
- **Perfil personalizado**: Configura tus preferencias de aprendizaje
- **Responsive**: Diseño adaptado para móvil y escritorio
- **Persistencia**: Todos tus datos se guardan en localStorage

## 🛠️ Tecnologías

- **React 19** - Framework de UI
- **Vite** - Build tool y dev server
- **React Router DOM v6** - Enrutamiento
- **CSS puro** - Sin frameworks de CSS
- **Context API** - Gestión de estado global
- **localStorage** - Persistencia de datos

## 📦 Instalación

\`\`\`bash
# Instalar dependencias
npm install 

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Vista previa de producción
npm run preview
\`\`\`

## 📁 Estructura del proyecto

\`\`\`
src/
├── Componentes/       # Componentes reutilizables
│   ├── TopBar.jsx
│   ├── SwipeCard.jsx
│   ├── Controles.jsx
│   ├── HardwareCard.jsx
│   ├── Badge.jsx
│   ├── EmptyState.jsx
│   └── Toast.jsx
├── rutas/            # Páginas de la aplicación
│   ├── Landing.jsx
│   ├── Swipe.jsx
│   ├── Favoritos.jsx
│   ├── Detalle.jsx
│   ├── Comparar.jsx
│   ├── Descubrir.jsx
│   ├── Perfil.jsx
│   └── NotFound.jsx
├── Store/            # Estado global
│   ├── store.jsx
│   └── storage.js
├── data/             # Datos de memorias
│   └── components.json
└── styles/           # Estilos globales
    └── globales.css
\`\`\`

## 🎮 Uso

1. **Landing**: Página de inicio con información sobre la app
2. **Swipe**: Desliza tarjetas de memorias (Like, Nope, Super Like, Rewind)
3. **Descubrir**: Explora todas las memorias con filtros avanzados
4. **Favoritos**: Revisa tus memorias guardadas
5. **Detalle**: Ve especificaciones completas de cada memoria
6. **Comparar**: Compara hasta 3 memorias lado a lado
7. **Perfil**: Configura preferencias y reinicia datos

## 🎨 Diseño

El diseño está inspirado en Tinder con:
- Tarjetas apiladas con efecto de profundidad
- Gestos de swipe con mouse y touch
- Botones circulares de acción
- Gradientes sobre imágenes
- Diseño responsive mobile-first
- Transiciones suaves

## 📊 Datos

La aplicación incluye ~40 tipos diferentes de memoria:
- DDR SDRAM (DDR, DDR2, DDR3, DDR4, DDR5)
- GDDR (GDDR5, GDDR6, GDDR6X)
- LPDDR (LPDDR4, LPDDR5)
- SRAM, DRAM, SDRAM, RDRAM
- ROM, EEPROM, Flash NAND
- Caché (L1, L2, L3, L4)
- Memorias especiales (HBM2, Optane, MRAM, FRAM)

## 🔧 Arquitectura

- **Estado global**: React Context API con reducer
- **Persistencia**: localStorage con hidratación automática
- **Enrutamiento**: React Router DOM v6
- **Gestos**: Eventos Pointer API para swipe
- **Estilos**: CSS modular con variables CSS

## 📱 Responsive

- Mobile: < 768px (diseño vertical, stack completo)
- Tablet: 768px - 1024px (grid adaptativo)
- Desktop: > 1024px (sidebar + contenido principal)

## 🎯 Funcionalidades del Swipe

- **Like**: Desliza a la derecha o botón verde
- **Nope**: Desliza a la izquierda o botón rojo
- **Super Like**: Desliza hacia arriba o botón azul (añade a favoritos)
- **Rewind**: Deshace la última acción

## 📄 Licencia

Proyecto educativo sobre memorias de hardware - 2025

---

Desarrollado con ⚡ por Hardware Match
