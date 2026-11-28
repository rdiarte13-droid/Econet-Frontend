# EcoNet

EcoNet es una aplicación web ambiental desarrollada con React y Vite. Presenta iniciativas de reciclaje y reutilización, permite conocer comunidades locales, localizar puntos verdes y navegar por contenidos educativos.

## Funcionalidades

- Página principal con presentación de EcoNet y acceso a las principales secciones.
- Mapa interactivo de puntos verdes en San Miguel de Tucumán.
- Información sobre materiales reciclables y manualidades con residuos.
- Consejos de reciclaje, separación y reutilización de materiales.
- Historia de una emprendedora local y su iniciativa de reutilización de frascos.
- Registro y administración visual de comunidades ambientales.
- Formulario de inicio de sesión y registro en la interfaz.
- Sección de contacto y navegación adaptable a dispositivos móviles.

## Tecnologías

- React 19
- Vite
- React Router DOM
- Bootstrap 5
- React Bootstrap
- Leaflet y React Leaflet
- SweetAlert2

## Requisitos

- Node.js
- npm

## Instalación y ejecución

Desde la raíz del proyecto:

```bash
cd EcoNet
npm install
npm run dev
```

Vite indicará la dirección local en la terminal, normalmente `http://localhost:5173`.

## Comandos disponibles

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Genera la versión de producción en dist/
npm run preview  # Previsualiza la compilación de producción
```

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Página principal y secciones de inicio, puntos verdes, información, comunidades y contacto |
| `/comunidades` | Comunidades ambientales y formulario para agregarlas o eliminarlas |
| `/informacion` | Información ambiental general |
| `/informacion1` | Manualidades educativas con materiales reciclables |
| `/informacion2` | Reciclaje y reutilización de materiales |
| `/informacion3` | Impacto colectivo e historia de la emprendedora Matina |
| `/login` | Inicio de sesión y registro de interfaz |

## Puntos verdes

El mapa utiliza los datos de `src/data/puntosVerdes.js` y presenta ubicaciones de San Miguel de Tucumán obtenidas del portal municipal.

- Las ubicaciones permanentes se muestran con Leaflet y OpenStreetMap.
- Los puntos que comparten coordenadas se agrupan en un solo marcador.
- Los datos aproximados se identifican en el mapa.
- Cada marcador puede enlazar a la fuente municipal correspondiente.

## Estado y persistencia

La aplicación funciona actualmente como frontend:

- Las comunidades se agregan y eliminan durante la sesión en el estado de React y no se guardan al recargar.
- El formulario de login permite cambiar entre inicio de sesión y registro.
- El registro no está conectado a un backend ni a un servicio de autenticación real.

## Estructura principal

```text
EcoNet/
├── public/
│   └── images/                 # Imágenes usadas por las páginas educativas
├── src/
│   ├── components/
│   │   ├── Routes/             # Configuración adicional de rutas
│   │   ├── contacto.jsx
│   │   ├── footer.jsx
│   │   ├── inicio.jsx
│   │   ├── mapa.jsx
│   │   ├── navbar.jsx
│   │   ├── puntos-verdes.jsx
│   │   └── ...
│   ├── data/
│   │   └── puntosVerdes.js     # Datos de puntos verdes
│   ├── Pages/
│   │   ├── comunidades.jsx
│   │   ├── Login.jsx
│   │   ├── informacion1.jsx
│   │   ├── informacion2.jsx
│   │   ├── informacion3.jsx
│   │   └── ...
│   ├── app.jsx                 # Composición y rutas principales
│   ├── index.css
│   └── main.js                 # Punto de entrada
├── index.html
└── package.json
```

## Compilación

Para generar los archivos listos para producción:

```bash
npm run build
```

La salida se guarda en el directorio `dist/`.
