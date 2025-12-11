# 📚 Gestor de Biblioteca - Frontend Web

## Descripción General

Esta es una aplicación frontend construida con **React 18**, **TypeScript** y **Vite** que sirve como interfaz para gestionar libros y préstamos. 

La aplicación se comunica con una API REST (.NET) a través de **axios** e implementa navegación mediante **react-router-dom**, ofreciendo funcionalidades completas de CRUD para libros y administración de préstamos.

## Requisitos de Sistema

Antes de comenzar, asegúrate de tener:
- **Node.js** versión 16 o superior
- **npm** (gestor de paquetes de Node)
- **API Backend** ejecutándose en paralelo (consulta el [repositorio de la API](https://github.com/karenZoca/SW1_T2_soca_guzman_API))

## Ubicación de los Servicios

Los servicios corren en los siguientes puertos locales:

| Servicio | Puerto | URL |
|----------|--------|-----|
| Frontend | 5173 | http://localhost:5173 |
| Backend API | 5185 | http://localhost:5185 |

## Proceso de Configuración e Inicio

### Paso 1: Preparar el Entorno del Backend

En una terminal independiente, navega a tu directorio de API y ejecuta:

```powershell
cd C:\ruta\a\tu\API
dotnet run --project src\Library.API\Library.API.csproj
```

> El backend debe estar activo antes de que funcione correctamente el frontend.

### Paso 2: Instalar Dependencias del Frontend

Abre una nueva terminal en la carpeta del frontend:

```powershell
cd C:\ruta\a\SW1_T2_soca_guzman_WEB
npm install
```

Esta acción descarga e instala todos los paquetes necesarios (solo es necesario hacerlo una vez, a menos que modifiques `package.json`).

### Paso 3: Configurar Conexión a la API (Opcional)

Si tu API está ejecutándose en `http://localhost:5185`, puedes omitir este paso. De lo contrario:

```powershell
copy .env.example .env
```

Luego, abre el archivo `.env` recién creado con un editor de texto y modifica `VITE_API_URL` según la dirección real de tu API.

> **Aclaración**: El frontend posee una URL de API predeterminada. Solo necesitas un archivo `.env` si está en una ubicación diferente.

### Paso 4: Lanzar el Servidor de Desarrollo

En la terminal del frontend, ejecuta:

```powershell
npm run dev
```

El navegador debería abrir automáticamente en `http://localhost:5173`. Si no sucede, accede manualmente a esa dirección.

## Comandos Útiles para Desarrollo

```powershell
npm run dev      # Inicia el servidor con hot-reload
npm run build    # Compila la aplicación para producción
npm run preview  # Visualiza la versión compilada localmente
```

## Solución de Problemas Comunes

**La interfaz no se carga:**
- Verifica que el backend esté en ejecución en el puerto indicado
- Confirma que `VITE_API_URL` coincida con la dirección de tu API

**Errores de dependencias:**
- Ejecuta nuevamente `npm install`
- Borra la carpeta `node_modules` e intenta de nuevo

**Puerto 5173 ocupado:**
- Usa `npm run dev -- --port 3000` para cambiar el puerto

**Problemas de CORS:**
- Asegúrate de que el backend permite solicitudes desde `http://localhost:5173`

## Estructura del Proyecto

```
.
├── src/
│   ├── App.tsx              # Componente principal con enrutamiento
│   ├── main.tsx             # Punto de entrada de React
│   ├── index.css            # Estilos globales
│   ├── pages/               # Páginas de la aplicación
│   │   ├── BooksPage.tsx    # Gestión completa de libros
│   │   └── LoansPage.tsx    # Administración de préstamos
│   └── services/            # Capa de servicios HTTP
│       ├── api.ts           # Configuración de axios
│       ├── bookService.ts   # Operaciones con libros
│       └── loanService.ts   # Operaciones con préstamos
├── package.json             # Dependencias del proyecto
├── vite.config.ts           # Configuración de Vite
└── tsconfig.json            # Configuración de TypeScript
```

## Stack Tecnológico

| Tecnología | Versión | Función |
|------------|---------|---------|
| React | 18.2.0+ | Framework UI |
| TypeScript | 5.1.0+ | Tipado de JavaScript |
| Vite | 5.0.0+ | Bundler y servidor dev |
| Axios | 1.4.0+ | Cliente HTTP |
| React Router | 6.14.1+ | Enrutamiento de páginas |

---

**Última actualización**: Diciembre 2024
