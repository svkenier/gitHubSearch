# 🐙 GitHub User Search App

Una aplicación web moderna y minimalista para buscar y visualizar perfiles de usuarios de GitHub, construida con React, TypeScript y Material UI.

![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Material UI](https://img.shields.io/badge/Material--UI-0081CB?style=for-the-badge&logo=material-ui&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

## ✨ Características

- 🔍 **Búsqueda en tiempo real** de usuarios de GitHub
- 👤 **Visualización completa del perfil** con avatar, bio, ubicación y compañía
- 📊 **Estadísticas del usuario**: followers, following y repositorios públicos
- 🎨 **Diseño minimalista** con Material UI
- ⚡ **Caché inteligente** con TanStack Query
- 🚀 **Rendimiento optimizado** con Vite
- 📱 **Responsive design** adaptable a todos los dispositivos
- 🌐 **Integración con GitHub API** REST

## 🛠️ Tecnologías Utilizadas

### Core

- **[React 18](https://react.dev/)** - Librería de UI
- **[TypeScript](https://www.typescriptlang.org/)** - Tipado estático
- **[Vite](https://vitejs.dev/)** - Build tool y dev server

### UI & Styling

- **[Material UI (MUI)](https://mui.com/)** - Componentes de UI
- **[@mui/icons-material](https://mui.com/material-ui/material-icons/)** - Iconos de Material Design

### State Management & Data Fetching

- **[TanStack Query (React Query)](https://tanstack.com/query/latest)** - Manejo de estado asíncrono y caché

### Package Manager

- **[pnpm](https://pnpm.io/)** - Gestor de paquetes rápido y eficiente

## 📦 Instalación

### Prerrequisitos

- Node.js 18+
- pnpm (recomendado) o npm

### Pasos

1. **Clonar el repositorio**

```bash
git clone <url-del-repositorio>
cd gitHubApp
```

2. **Instalar dependencias**

```bash
pnpm install
# o
npm install
```

3. **Ejecutar en modo desarrollo**

```bash
pnpm run dev
# o
npm run dev
```

4. **Abrir en el navegador**

```
http://localhost:5173
```

## 🚀 Scripts Disponibles

```bash
pnpm run dev      # Inicia el servidor de desarrollo
pnpm run build    # Construye la aplicación para producción
pnpm run preview  # Previsualiza la build de producción
pnpm run lint     # Ejecuta el linter
```

## 📁 Estructura del Proyecto

```
gitHubApp/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   ├── EmptyState.tsx   # Estado vacío con logo de GitHub
│   │   ├── SearchBar.tsx    # Barra de búsqueda
│   │   └── UserCard.tsx     # Tarjeta de perfil de usuario
│   ├── hooks/               # Custom hooks
│   │   ├── useGitHubData.ts # Hook para fetch de datos de GitHub
│   │   └── useSearchUser.ts # Hook para manejo del estado de búsqueda
│   ├── types/               # Definiciones de tipos TypeScript
│   │   └── github.ts        # Interfaces de GitHub API
│   ├── App.tsx              # Componente principal
│   └── main.tsx             # Punto de entrada
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 🎯 Uso

1. **Buscar un usuario**: Escribe el nombre de usuario de GitHub en la barra de búsqueda
2. **Ver perfil**: La aplicación mostrará automáticamente:
   - Avatar del usuario
   - Nombre de usuario y link al perfil
   - Biografía
   - Ubicación y compañía (si están disponibles)
   - Estadísticas: followers, following y repositorios públicos

## 🔑 Características Técnicas

### Custom Hooks

- **useGitHubData**: Maneja la petición a la GitHub API con caché y estados de carga/error
- **useSearchUser**: Controla el estado de la búsqueda y el input del usuario

### Optimizaciones

- ✅ Peticiones solo cuando hay un username válido (`enabled` en useQuery)
- ✅ Caché automático de resultados con TanStack Query
- ✅ Tipado completo con TypeScript para mejor DX
- ✅ Componentes controlados para mejor rendimiento

### Manejo de Estados

- **Loading**: Indicador de carga mientras se obtienen los datos
- **Error**: Mensaje de error si la petición falla
- **Empty**: Logo de GitHub cuando no hay búsqueda activa
- **Success**: Muestra la tarjeta del usuario con todos los datos

## 🌐 API Utilizada

- **GitHub REST API v3**: `https://api.github.com/users/{username}`
- No requiere autenticación para búsquedas básicas
- Límite de rate: 60 peticiones por hora (sin autenticación)

## 🎨 Diseño

El diseño sigue los principios de **Material Design** con un enfoque minimalista:

- Paleta de colores neutral
- Bordes sutiles sin sombras pronunciadas
- Espaciado consistente
- Tipografía clara y legible
- Iconos de Material Design

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

Desarrollado con ❤️ usando React y TypeScript

---

⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!
