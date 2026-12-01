# Cotizador de monedas

Aplicación móvil desarrollada con Ionic 9 y Angular 22 para consultar
cotizaciones, convertir montos entre monedas y guardar monedas favoritas.

Proyecto final de Programación VI. Año 2026.

- **Alumno:** Isaias Almiron
- **Carrera:** Ingeniería Informática, 4to año, 8vo semestre, turno noche
- **Tema:** Cotizador de monedas
- **Stack:** Ionic 9, Angular 22, TypeScript y Capacitor

## Funcionalidades

- Tres pestañas: Cotizaciones, Conversor y Favoritos.
- Listado de cotizaciones con búsqueda y filtro de favoritas.
- Conversor entre las monedas que devuelve la API.
- Favoritos guardados en el dispositivo con `localStorage`.
- Indicador de carga y mensaje de error con botón de reintento.
- Botón para actualizar y gesto de recargar en la lista.

## Fuente de datos

- API: [open.er-api.com](https://open.er-api.com/)
- Endpoint: `https://open.er-api.com/v6/latest/USD`
- Actualización: una vez por día.
- Créditos: "Rates By Exchange Rate API".

La URL se configura en `src/environments/environment.ts` y en
`src/environments/environment.prod.ts`.

## Cómo ejecutar

```bash
npm install
ionic serve
```

Abre en `http://localhost:8100`.

Para generar el build de producción:

```bash
npm run build
```

El resultado queda en `www/`.

## Estructura

```text
src/app/
├── models/       Modelos de la API y de la pantalla
├── services/     Servicio de cotizaciones y servicio de favoritos
├── tabs/         Barra de pestañas y rutas
├── tab1/         Pantalla de cotizaciones
├── tab2/         Pantalla del conversor
└── tab3/         Pantalla de favoritos
```

## Capturas

| Cotizaciones | Conversor | Favoritos |
|---|---|---|
| ![Cotizaciones](docs/capturas/01-cotizaciones.png) | ![Conversor](docs/capturas/02-conversor.png) | ![Favoritos](docs/capturas/03-favoritos.png) |

| Estado de carga | Estado de error |
|---|---|
| ![Carga](docs/capturas/04-carga.png) | ![Error](docs/capturas/05-error.png) |

## Evidencias

Documento con las capturas y la explicación del proyecto:

[Evidencias del proyecto](docs/Evidencias-Cotizador-de-monedas.pdf)

## Uso de IA

Ver [IA.md](IA.md).

## Documentación del proyecto

La guía paso a paso y el material de referencia están fuera de este
repositorio, en la carpeta `../guia/`.
