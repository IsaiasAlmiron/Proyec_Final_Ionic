# Uso de inteligencia artificial

## Cómo usé la IA

La usé para:

- Entender conceptos de Ionic, Angular, TypeScript y RxJS.
- Revisar código y detectar errores puntuales.
- Comparar alternativas antes de decidir.
- Colaborar con el mockup HTML y con el PDF de evidencias.
- Redactar la guía de estudio.

No dejé que la IA reemplazara mi trabajo. La usé para consultar dudas y
revisar lo que iba escribiendo, y después probé cada cambio.

## Mi trabajo

- Elegí el tema y las tres pestañas.
- Armé el proyecto y la estructura de carpetas.
- Implementé y ajusté el modelo, los servicios y las pantallas.
- Conecté los servicios con las páginas.
- Manejé la carga, los errores y los favoritos.
- Probé la aplicación con la API real.
- Tomé las capturas de las tres pestañas y de los estados.
- Actualicé el README y el archivo IA.md.
- Generé el APK y creé el release.
- Hice los commits y verifiqué el build.

## Prompts principales

| Prompt | Qué obtuve | Qué corregí |
|---|---|---|
| "Armame un plan paso a paso para un proyecto final de Ionic con 3 tabs" | Una guía de trabajo y una lista de pasos | Adapté el plan a mi tema y a los archivos de mi proyecto |
| "Cómo paso las tasas de la API a guaraníes" | La fórmula de conversión | Verifiqué con USD, EUR y PYG y ajusté la división |
| "Por qué la pantalla queda cargando si la API responde bien" | La explicación de zoneless | Agregué ChangeDetectorRef en las páginas |
| "Cómo conecto el servicio con la página" | Un ejemplo de conexión | Adapté los nombres y probé la carga y el error |
| "Revisá la sintaxis y los comentarios del servicio" | Correcciones de sintaxis y comentarios | Probé el build y ajusté los comentarios a mi estilo |
| "Armá el mockup de las vistas y el PDF de evidencias" | El mockup y el PDF | Revisé el diseño y usé capturas reales de mi app |

## Errores de la IA que corregí

- Me propuso un cache para no pedir la API en cada pestaña. No era necesario
  para el TP y lo saqué.
- Propuso nombres en inglés para modelos y variables. Los cambié a español.
- Quiso traducir las claves del JSON de la API. Eso no se puede porque el
  servidor manda esos nombres.
- Agregó cambios en archivos que no correspondían. Los revertí y dejé solo lo
  que era parte de la pantalla o del servicio.

## Preguntas/conceptos con los que me ayudo la IA 

- Por qué Angular 22 zoneless necesita `ChangeDetectorRef.markForCheck()` y
  qué pasa si no se avisa el cambio después de una respuesta HTTP.
- Cómo convierto las tasas: `rates[X]` son unidades por 1 USD, así que el
  valor en guaraníes de 1 unidad se obtiene dividiendo, no multiplicando.
- Por qué las claves `result`, `base_code` y `rates` no se traducen: son el
  contrato del JSON, y el tipado de TypeScript no valida en ejecución.
- Por qué el orden de los operadores importa: `timeout` antes de `map` y
  `catchError` al final para capturar también los errores de la validación.
- Por qué `listar()` devuelve una copia del arreglo y cómo eso evita modificar
  el estado interno sin guardarlo en localStorage.
- Cómo funciona el orden: prioridad con `indexOf`, comparación con
  `localeCompare` y por qué el arreglo original no se modifica.
- Cómo funciona el flujo de favoritos: localStorage, `JSON.parse`, arreglo en
  memoria, `alternar()` y `JSON.stringify`.
- Por qué el monto empieza en `null` y cómo `Number()` convierte el texto que
  devuelve `ion-input`.

## Qué revisé y corregí

- Cambié los nombres de ejemplo por nombres de mi tema Cotizador.
- Corregí la fórmula de conversión a guaraníes.
- Agregué ChangeDetectorRef porque el proyecto es zoneless.
- Revisé que el proyecto compile con npm run build.
- Probé la app con la API real y con el estado de error.
- Tomé las capturas para el PDF de evidencias.

## Declaración

Desarrollé el proyecto con la IA como apoyo para explicar, revisar y corregir.
Revisé el código, lo adapté a mi tema, lo probé y puedo explicar cada parte si
el docente me lo pide.
