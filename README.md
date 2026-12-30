# EcoTrack

Base de la web de EcoTrack, creada con **React, JavaScript y Vite**. Las pantallas y funciones se construirán progresivamente a mano, siguiendo [DOCUMENTS.MD](./DOCUMENTS.MD).

La interfaz incluye sidebar, tarjetas de resumen, filtros visuales y gráficos con datos de ejemplo. La carga manual guarda gastos en `localStorage`; el listado debajo de los gráficos los muestra al guardar y al recargar la página. Los filtros del historial, la edición y eliminación, y la conexión de los registros guardados con las tarjetas y los gráficos están pendientes, al igual que las cuentas, los tickets y la base de datos compartida.

## Requisitos

- Node.js compatible con Vite. Consultar los requisitos vigentes en la [guía oficial de Vite](https://vite.dev/guide/).
- npm, incluido con Node.js.

## Ejecutar el proyecto

Desde la carpeta raíz:

```bash
npm install
npm run dev
```

Abrí la URL que indique la terminal, normalmente `http://localhost:5173`. Al guardar cambios en los componentes, Vite los actualiza en el navegador durante el desarrollo.

Las dependencias ya están instaladas en la copia de trabajo donde se preparó esta base. Al clonar el proyecto en otra carpeta o computadora, instalarlas antes de ejecutar los comandos.

## Comandos

| Comando | Función |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Genera la versión de producción en `dist/`. |
| `npm run preview` | Permite revisar localmente una compilación generada con `build`. |
| `npm run lint` | Revisa el código con Oxlint, incluido en la plantilla oficial. |

## Archivos principales

```text
EcoTrack/
├── index.html          # Documento HTML de entrada y contenedor root
├── package.json        # Dependencias y comandos
├── package-lock.json   # Versiones resueltas por npm
├── vite.config.js      # Configuración de Vite y su plugin para React
├── .oxlintrc.json      # Configuración del análisis de código
└── src/
    ├── main.jsx        # Monta App en el documento HTML
    ├── App.jsx         # Componente principal: punto de partida para la interfaz
    ├── App.css         # Estilos del componente App
    └── index.css       # Estilos globales y colores básicos
```

Los archivos `.jsx` contienen JavaScript con sintaxis JSX; el código de la aplicación está en JavaScript. Los paquetes `@types/react` y `@types/react-dom` de la plantilla aportan información al editor, sin convertir el proyecto a TypeScript.

Vite transforma y empaqueta el código y los recursos de la web. React se ejecuta en el navegador y renderiza la interfaz dentro de `root`.

## Variables de entorno

La base actual no requiere variables de entorno. Cuando se integre un servicio, se documentarán sus variables y se añadirá una plantilla `.env.example` sin secretos.

Los archivos `.env` y sus variantes locales quedan excluidos de Git. Las variables que Vite expone al cliente, como las que comienzan por `VITE_`, son públicas en el código generado y deben contener únicamente valores apropiados para el navegador.

## Documentación del proyecto

- [DOCUMENTS.MD](./DOCUMENTS.MD): funciones, alcance, estilo aprobado y decisiones técnicas.
- [AGENTS.MD](./AGENTS.MD): instrucciones de colaboración y trabajo en el repositorio.

Referencias: [React](https://react.dev/learn/build-a-react-app-from-scratch), [Vite](https://vite.dev/guide/) y [Oxlint](https://oxc.rs/docs/guide/usage/linter).
