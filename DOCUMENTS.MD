# EcoTrack — Documentación del proyecto

**Versión documental:** 0.1

**Estado:** prototipo web en desarrollo con React, JavaScript y Vite. La carga manual guarda gastos en `localStorage` y un listado permite consultarlos, incluso después de recargar la página. La interfaz incluye sidebar, tarjetas, filtros visuales y gráficos con datos de ejemplo; los filtros del historial, la edición y eliminación, y la conexión de los registros al resumen y los gráficos están pendientes, al igual que las cuentas y la persistencia compartida.

Este documento define qué es EcoTrack, sus funciones, el alcance de la primera versión y la interfaz que debe guiar su desarrollo. Las instrucciones para trabajar en el repositorio están en [AGENTS.MD](./AGENTS.MD).

Las secciones identificadas como pendientes contienen decisiones abiertas. Las herramientas que se evaluaron durante la planificación no se consideran contratadas, configuradas ni integradas.

## 1. Qué es EcoTrack

EcoTrack es una aplicación de finanzas personales para registrar gastos y comprender cómo se distribuyen a lo largo del tiempo y entre distintas categorías.

El usuario puede cargar un gasto a mano o utilizar una imagen de un ticket para facilitar su registro. Los datos confirmados alimentan un historial y gráficos de barras y de torta.

El producto contempla una aplicación móvil y una página web. Ambas utilizan la misma cuenta y los mismos datos guardados en un servicio compartido en internet.

### Objetivos

- Reducir el esfuerzo de registrar compras cotidianas.
- Mostrar cuánto se gastó por semana y por mes.
- Identificar qué categorías concentran los gastos de cada período.
- Permitir consultar y administrar los gastos desde el celular y la computadora.
- Ofrecer una interfaz clara y una primera versión de alcance acotado que pueda mejorarse a partir del uso.

## 2. Decisiones del producto

| Tema | Definición |
| --- | --- |
| Unidad de registro | Cada ticket confirmado representa un único gasto por su importe total. |
| Categoría | El usuario elige una categoría general por gasto mediante un desplegable. |
| Detalle del ticket | La primera versión extrae comercio, fecha e importe total. |
| Revisión | El usuario revisa y puede corregir los datos extraídos antes de guardar. |
| Plataformas | Web y aplicación móvil, con cuenta y almacenamiento compartidos. |
| Tecnología web | React con JavaScript y Vite. Recharts para los gráficos del prototipo web. La navegación y las demás bibliotecas se definirán cuando sean necesarias. |
| Tecnología móvil | React Native. El entorno de desarrollo y las plataformas de lanzamiento deben definirse al preparar la app. |
| Carga en web | Registro manual o selección de una imagen del ticket. |
| Persistencia de pruebas | La carga manual guarda gastos en `localStorage` para validar el flujo web antes de integrar la base de datos. |
| Carga en móvil | Registro manual, fotografía con la cámara o selección de una imagen. |
| Análisis | Barras semanales y mensuales; tortas por categoría para semanas y meses. |
| Diseño | Propuesta moderna aprobada, con tonos neutros y acentos menta. |
| Orden de trabajo | Documentación y web primero; luego integración de los servicios y aplicación móvil. |

Por ejemplo, una compra de supermercado que incluya alimentos y limpieza se registra completa como un gasto de la categoría elegida. La categoría puede corregirse posteriormente.

## 3. Alcance de la primera versión

La primera versión completa comprende el registro de gastos, las cuentas de usuario, los gráficos y el acceso compartido desde web y móvil. Su desarrollo se realizará por etapas; el prototipo web con datos de ejemplo es una de esas etapas.

### Funciones incluidas

| Función | Web | Aplicación móvil |
| --- | --- | --- |
| Crear cuenta, iniciar sesión, cerrar sesión y recuperar el acceso | Sí | Sí |
| Registrar un gasto manual | Sí | Sí |
| Elegir una categoría general | Sí | Sí |
| Seleccionar una imagen de un ticket | Sí | Sí |
| Fotografiar un ticket desde la aplicación | Fuera del flujo inicial de la web | Sí |
| Extraer y revisar los datos generales del ticket | Sí | Sí |
| Consultar, editar y eliminar gastos propios | Sí | Sí |
| Consultar el historial por período y categoría | Sí | Sí |
| Ver barras semanales y mensuales | Sí | Sí |
| Ver tortas semanales y mensuales por categoría | Sí | Sí |
| Reflejar los cambios realizados desde la otra plataforma | Sí | Sí |

El alcance inicial utiliza categorías predefinidas, una sola moneda y conexión a internet para guardar cambios en el sistema compartido. La moneda concreta y las plataformas móviles de lanzamiento están pendientes de definición.

### Fuera del alcance inicial

- Identificación, clasificación o reparto de gastos por producto del ticket.
- Categorías creadas o personalizadas por cada usuario.
- Presupuestos, objetivos de ahorro y alertas de consumo.
- Conversión de monedas y análisis con múltiples monedas.
- Integraciones bancarias e importación automática de movimientos.
- Registro automático de gastos recurrentes; la categoría Suscripciones solo clasifica un gasto.
- Edición sin conexión y resolución de conflictos entre dispositivos desconectados.
- Cuentas familiares, gastos compartidos o colaboración entre usuarios.

Estas funciones podrán evaluarse más adelante; no son compromisos de versiones futuras.

## 4. Cuentas y acceso

El usuario debe poder crear una cuenta, iniciar sesión desde cualquiera de las plataformas, cerrar su sesión y recuperar el acceso cuando corresponda.

- Una cuenta identifica a la misma persona en web y móvil.
- Cada gasto pertenece a un único usuario.
- La autorización debe impedir consultar o modificar gastos e imágenes de otras cuentas.
- Las credenciales y las sesiones se gestionarán con un sistema de autenticación establecido.
- El método de registro, la verificación de la cuenta, la duración de las sesiones y el proveedor de autenticación están pendientes de selección.

## 5. Registro de gastos

### 5.1. Carga manual

El formulario permite ingresar los siguientes datos:

| Campo | Requisito | Descripción |
| --- | --- | --- |
| Importe | Obligatorio | Total del gasto, mayor que cero, expresado en la moneda del producto. |
| Fecha | Obligatorio | Fecha de la compra o del gasto. |
| Comercio o descripción | Obligatorio | Nombre que permite reconocer el gasto en el historial. |
| Categoría | Obligatorio | Una opción del desplegable de categorías predefinidas. |
| Nota | Opcional | Información adicional que el usuario quiera recordar. |

La aplicación valida los datos, muestra los errores junto al formulario y confirma cuándo el guardado se completó. El usuario puede cancelar la carga.

### 5.2. Carga desde un ticket

1. El usuario fotografía el ticket en la app móvil o selecciona una imagen existente.
2. El sistema procesa la imagen para intentar extraer comercio, fecha e importe total.
3. La interfaz presenta los datos extraídos y permite completarlos o corregirlos.
4. El usuario selecciona la categoría general del gasto.
5. El usuario confirma y el gasto se guarda.
6. Se actualizan el historial, los totales y los gráficos afectados.

La lectura de texto de una imagen se conoce como OCR. El servicio o tecnología que se utilizará todavía no fue elegido.

La extracción puede fallar o devolver datos incompletos. En ese caso, el usuario debe poder completar el registro manualmente. La interpretación del sistema es una propuesta que requiere confirmación; el importe detectado no se convierte automáticamente en un gasto confirmado.

Las imágenes deben validarse antes de procesarlas. Los formatos admitidos, el tamaño máximo y la política de conservación de las fotos se definirán durante la integración.

### 5.3. Categorías iniciales

- Supermercado.
- Comidas y restaurantes.
- Transporte.
- Vivienda.
- Servicios.
- Suscripciones.
- Entretenimiento.
- Salud.
- Educación.
- Ropa y compras personales.
- Otros.

La categoría se elige manualmente y se aplica al importe completo. Su significado y nombre deben ser consistentes entre formularios, historial y gráficos de ambas plataformas. En la web actual, el formulario y el listado comparten los identificadores y nombres definidos en `src/expenseCategories.js`.

### 5.4. Historial, edición y eliminación

El historial muestra los gastos del usuario con su descripción, categoría, fecha e importe. Debe permitir seleccionar el período y filtrar por categoría.

**Estado actual:** debajo de los gráficos se muestran todos los gastos guardados en este navegador, con las últimas incorporaciones primero y la nota cuando exista. El listado se actualiza al guardar y se recupera al recargar la página. Incluye un contador, un mensaje cuando todavía no hay registros y otro si falla su lectura. Los filtros, la edición y la eliminación están pendientes.

Desde el historial se puede abrir un gasto para editar sus datos o eliminarlo. Cualquier cambio confirmado debe reflejarse en los totales y gráficos de los períodos afectados y quedar disponible en la otra plataforma.

La vista previa incluye una acción Deshacer después de eliminar. La implementación debe ofrecer una recuperación temporal o una confirmación previa que evite eliminaciones accidentales; el mecanismo de persistencia se definirá al diseñar los datos.

## 6. Resumen y gráficos

### 6.1. Resumen del período

La pantalla de resumen presenta:

- Total gastado en el mes seleccionado.
- Cantidad de gastos registrados en ese mes.
- Categoría con mayor gasto y su participación en el total.
- Gráficos y una lista de los últimos gastos.

### 6.2. Barras por semana

Muestran la suma de gastos de cada semana o tramo semanal del mes seleccionado. Cada barra debe identificar su período y permitir conocer el importe representado.

Los límites del mes se calculan a partir del mes y el año consultados, contemplando meses de 28, 29, 30 o 31 días y años bisiestos. La cantidad de días se puede obtener con las funciones de calendario del lenguaje o una biblioteca de fechas; esta necesidad no requiere una API externa de calendario.

La cantidad de días del mes y la definición de una semana son decisiones distintas. La propuesta para la versión definitiva es agrupar de lunes a domingo y mostrar únicamente los días que pertenezcan al mes seleccionado:

- Si el mes comienza a mitad de semana, la primera barra abarca desde el primer día del mes hasta ese domingo.
- Las barras intermedias representan semanas completas de lunes a domingo.
- Si el mes termina a mitad de semana, la última barra finaliza en el último día real del mes.
- Según el calendario, el mes puede ocupar entre cuatro y seis barras. Las semanas parciales deben identificarse con sus fechas para que la diferencia de duración sea visible.
- Ningún gasto del mes debe quedar fuera ni contarse en dos barras. La suma de las barras debe coincidir con el total del mes para los mismos filtros.

Esta propuesta de agrupación sigue pendiente de confirmación. La vista previa utiliza provisionalmente tramos del 1 al 7, del 8 al 14, del 15 al 21, del 22 al 28 y del 29 al último día, cuando exista; estos tramos también se pueden adaptar al calendario, pero no representan necesariamente semanas de lunes a domingo. Una vez definida la convención, debe aplicarse igualmente a las barras, las tortas semanales y ambas plataformas.

### 6.3. Barras por mes

Muestran la suma de los gastos de cada mes dentro del año consultado. La vista debe identificar el año y distinguir los meses sin registros.

### 6.4. Tortas por categoría

Muestran cuánto representa cada categoría dentro del gasto de una semana o de un mes. Incluyen una leyenda, porcentajes y el importe total del período analizado.

Para facilitar la lectura pueden agruparse categorías menores bajo la etiqueta Otras categorías. Esta agrupación es de presentación y se distingue de la categoría real Otros; conserva todos los importes de los registros originales.

### 6.5. Reglas comunes

- Todos los cálculos utilizan gastos confirmados del usuario autenticado.
- A igualdad de usuario, período y filtros, web y móvil muestran los mismos valores.
- La fecha del gasto determina el período; la fecha de carga se conserva por separado.
- Los importes requieren aritmética decimal exacta o unidades monetarias mínimas enteras.
- Los porcentajes se calculan a partir de los importes originales; el redondeo es de presentación.
- Los períodos sin gastos muestran un estado vacío claro, sin porcentajes inválidos ni errores por división por cero.
- La selección del período del gráfico de torta debe ser visible, incluso cuando difiera del mes completo mostrado en el resumen.
- La convención semanal y el tratamiento de fechas deben ser comunes a ambas plataformas.

## 7. Datos compartidos y sincronización

La app móvil y la web acceden a un servicio común que gestiona identidad, autorización y datos persistentes.

```text
App móvil ─┐
           ├── Servicio compartido / API ── Base de datos PostgreSQL
Web ───────┘             │
                        ├── Autenticación
                        └── Almacenamiento privado de imágenes
```

PostgreSQL es el gestor de base de datos previsto. El proveedor y la arquitectura concreta de los servicios todavía deben definirse. Se evaluó Supabase como una opción que podría cubrir varias de estas piezas.

La sincronización requiere que ambas interfaces guarden y consulten los mismos registros. La elección de SQL por sí sola no implementa la actualización de las pantallas.

- Una creación, edición o eliminación confirmada debe estar disponible al actualizar los datos desde el otro dispositivo.
- La interfaz muestra los estados de carga, guardado, éxito y error.
- Si una operación falla, debe permitir reintentar sin presentar el cambio como guardado.
- Los reintentos de una misma creación deben evitar duplicar el gasto.
- Se definirá si las pantallas abiertas reciben cambios en tiempo real o mediante otra estrategia de actualización.
- El funcionamiento sin conexión y la edición simultánea requieren decisiones adicionales y quedan fuera del alcance inicial.

### Persistencia provisional para probar el flujo web

**Decisión confirmada:** al implementar la carga de gastos, los registros se guardarán en `localStorage`. Esta etapa permitirá probar la creación, consulta, edición y eliminación de gastos, conservarlos al recargar la página y comprobar su efecto en tarjetas, historial y gráficos.

**Estado:** la creación manual, la lectura inicial, el guardado en `localStorage` y el listado de gastos están implementados. El formulario valida sus campos, confirma el guardado y conserva el borrador si falla la escritura. El listado utiliza los registros reales y muestra sus importes con dos decimales y sus fechas sin conversiones de zona horaria. Los filtros del historial, la edición y eliminación, y la conexión de los gastos guardados a tarjetas y gráficos están pendientes; los gráficos actuales utilizan datos de ejemplo.

- La lectura y escritura se concentrarán en una capa de almacenamiento, separada de los componentes de la interfaz.
- Las tarjetas, el historial y los gráficos utilizarán la misma lista de gastos guardados.
- Los registros de prueba permanecerán en el navegador y origen donde se carguen. La sincronización entre dispositivos forma parte de la integración posterior con los servicios compartidos.
- Al integrar la base de datos PostgreSQL, se sustituirá el acceso a `localStorage` por el servicio de datos correspondiente, conservando la interfaz y las reglas de cálculo.
- El tratamiento de los gastos locales existentes durante ese cambio se definirá al preparar la integración.

La persistencia compartida y el acceso entre dispositivos deberán integrarse para completar el producto.

### Formato del gasto local

La clave `ecotrack.expense.v1` contiene una lista JSON de gastos individuales con estos campos:

| Campo | Contenido |
| --- | --- |
| `id` | Identificador UUID del registro. |
| `description` | Comercio o descripción, sin espacios sobrantes en los extremos. |
| `amountInCents` | Importe positivo en centavos enteros seguros para JavaScript. Por ejemplo, 1234,56 se guarda como `123456`. |
| `date` | Fecha elegida para el gasto, en formato `YYYY-MM-DD`. |
| `category` | Identificador de la categoría seleccionada, como `supermercado`. |
| `note` | Nota opcional; se guarda una cadena vacía cuando no se completa. |
| `origin` | `manual` para los registros creados desde este formulario. |
| `createdAt` | Momento de creación del registro, en formato ISO. |

El importe se convierte a centavos antes de guardar. La fecha del gasto se conserva como fecha de calendario y la creación se registra por separado. El guardado exitoso actualiza el estado de React y cierra el formulario; los errores de lectura o escritura se informan sin sobrescribir registros existentes con una lista vacía.

### Modelo de datos conceptual

| Entidad | Información principal |
| --- | --- |
| Identidad | Identificador de la cuenta, gestionado por autenticación. |
| Perfil | Relación con la cuenta, nombre y preferencias que se definan. |
| Categoría | Identificador y nombre de una opción predefinida. |
| Gasto | Identificador, propietario, importe, fecha, descripción, categoría, nota opcional, origen manual o ticket y marcas de creación y modificación. |
| Imagen de ticket | Referencia privada al archivo y su relación con el usuario y el gasto, si se conserva. |

Este modelo describe relaciones y necesidades del producto. El esquema SQL, los índices, las migraciones y las políticas de acceso se diseñarán durante la implementación.

## 8. Interfaz y estilo aprobados

La referencia de la primera versión es la segunda propuesta visual aprobada: **la interfaz moderna con acentos menta**. La propuesta inicial de tonos verdes apagados quedó reemplazada por esta dirección visual.

Las especificaciones siguientes registran en el repositorio los elementos principales de la vista previa, identificada como `ecotrack-preview-modern.html`. Ese archivo de la conversación todavía no forma parte de este repositorio.

### 8.1. Distribución

- Barra lateral con la marca EcoTrack, navegación Resumen y Mis gastos, y un área de cuenta.
- Encabezado principal con título, descripción breve y acción Nuevo gasto.
- Selector de mes sobre el contenido.
- Primera fila con tres tarjetas: total del mes, cantidad de gastos y categoría principal.
- Segunda fila con barras a la izquierda y torta por categoría a la derecha.
- Bloque de últimos gastos debajo, con acceso al historial completo.
- Formulario de carga y edición coherente con el mismo sistema visual.
- Flujos de acceso y recuperación de cuenta con el mismo lenguaje visual; sus pantallas todavía deben diseñarse.

El panel conserva esta jerarquía. Las incorporaciones necesarias para completar las funciones deben integrarse respetando la distribución aprobada.

### 8.2. Dirección visual

- Estética moderna de finanzas personales, con superficies limpias y contraste claro.
- Fondos neutros, grafito en modo oscuro y tonos claros en modo claro.
- Menta como acento principal de marca, acciones y selección.
- Tarjeta del total destacada con fondo menta y texto oscuro.
- Iconos lineales consistentes; el prototipo utiliza Lucide como referencia.
- Sombras sutiles, bordes discretos y esquinas redondeadas.
- Cifras y títulos con jerarquía visible y números alineados en tablas y resúmenes.
- Colores de categoría consistentes entre leyendas, gráficos e indicadores.
- Estados de interacción breves y discretos, respetando la preferencia de movimiento reducido.

### 8.3. Paleta de referencia

| Uso | Modo claro | Modo oscuro |
| --- | --- | --- |
| Fondo principal | `#F5F7FB` | `#0D1119` |
| Tarjetas y paneles | `#FFFFFF` | `#171D28` |
| Barra lateral | `#FFFFFF` | `#111722` |
| Texto principal | `#182034` | `#F2F5FC` |
| Texto secundario | `#65718A` | `#A1ADC2` |
| Bordes | `#E6EAF2` | `#2A3343` |
| Acento menta | `#087B61` | `#65E4BD` |
| Botón principal | `#087B61` | `#90EFC9` |
| Texto del botón principal | `#FFFFFF` | `#072B22` |
| Fondo de selección | `#E7F8F1` | `#19382F` |
| Fondo de la tarjeta del total | `#D7FAE9` | `#B7F6D9` |
| Texto de la tarjeta del total | `#0C4837` | `#103D31` |
| Serie menta de gráficos | `#18A47E` | `#71DFB7` |
| Serie azul | `#5489DF` | `#7DA9FF` |
| Serie violeta | `#9565D7` | `#B094FF` |
| Serie ámbar | `#CE8C2A` | `#F2C673` |
| Serie rosa | `#D66C87` | `#F598B0` |
| Serie neutra | `#7B8DA8` | `#8499B8` |

El acento aprobado es menta. Las opciones azul y lima que podían explorarse en la vista previa son alternativas de diseño, no una función de personalización requerida para el producto.

### 8.4. Tipografía, dimensiones y adaptación

- Fuente de referencia: Manrope, con una alternativa de sistema si no está disponible.
- Pesos habituales de 400 a 800, con mayor énfasis en títulos e importes.
- Títulos principales de aproximadamente 24 a 30 px e importes destacados de 30 a 34 px.
- Texto de interfaz alrededor de 13 px, con etiquetas y valores de gráficos legibles.
- Campos editables de al menos 16 px en móvil para favorecer su uso.
- Radio de tarjetas de referencia: 18 px. Botones y campos: aproximadamente 10 a 11 px.
- Separación principal entre paneles: aproximadamente 20 px.
- Barra lateral de aproximadamente 170 px en escritorio, ajustable en anchos intermedios.
- En anchos intermedios, los gráficos se apilan cuando no tienen espacio suficiente.
- En pantallas pequeñas, la navegación pasa arriba, el total ocupa una fila y el formulario usa una columna.
- La web debe funcionar desde 320 px de ancho, con controles accesibles, etiquetas visibles y navegación por teclado.
- Los modos claro y oscuro mantienen la identidad y el contraste; el mecanismo de selección se definirá durante la implementación.

Estas dimensiones guían la implementación. La adaptación a dispositivos y la accesibilidad pueden requerir ajustes que conserven la jerarquía visual.

### 8.5. Lenguaje de la interfaz

La interfaz inicial será en español, con mensajes breves y voseo consistente: Elegí una categoría, Revisá los datos, Registrá tu compra. Los textos deben explicar acciones y errores con claridad.

El uso de ARS, las fechas de 2026 y los importes de las vistas previas son datos de demostración. No constituyen decisiones definitivas de moneda, límites de fecha ni información real de usuarios.

## 9. Seguridad y privacidad

- Verificar identidad y autorización en los servicios o en la base; la separación de usuarios debe ser efectiva aunque se modifique el cliente.
- Mantener privadas las imágenes de los tickets y limitar su acceso al propietario.
- Gestionar sesiones y credenciales con bibliotecas y servicios establecidos.
- Mantener las credenciales de administración y las conexiones privilegiadas a la base fuera de los clientes web y móvil.
- Guardar las API keys privadas, contraseñas y demás secretos de desarrollo en variables de entorno, mediante archivos locales como `.env` o `.env.local` cuando corresponda. Estos archivos no deben subirse a Git.
- Utilizar [`.gitignore`](./.gitignore) para excluir `.env` y sus variantes con secretos. `.gitignore` contiene patrones de exclusión y se versiona en el repositorio; los valores secretos se guardan en los archivos excluidos, no dentro de `.gitignore`.
- Cuando se definan las variables de configuración, documentar sus nombres en un archivo `.env.example` versionado, con valores vacíos o ficticios y sin secretos reales.
- En los entornos alojados, configurar los secretos mediante variables de entorno o el mecanismo de gestión de secretos del proveedor.
- Mantener las claves privadas en los servicios de servidor que las necesiten. Colocar una clave en `.env` y excluir ese archivo de Git no la protege si luego se incorpora al código distribuido al navegador o a la app móvil. Las claves expresamente publicables se tratan según los permisos de su proveedor.
- Validar importes, fechas, categorías y archivos en los puntos de entrada correspondientes.
- Evitar que registros de diagnóstico expongan contraseñas, sesiones, imágenes o datos privados de compras.
- Utilizar conexiones seguras para los servicios compartidos.
- Definir conservación de imágenes, copias de seguridad y eliminación de datos antes de operar con usuarios reales.

## 10. Etapas de trabajo

1. **Documentación inicial:** registrar producto, alcance, diseño y reglas de colaboración.
2. **Base web:** implementar la distribución aprobada y los gráficos con datos de ejemplo. Al desarrollar la carga manual, guardar los gastos en `localStorage` y validar el flujo completo con tarjetas, historial y gráficos alimentados por esos registros.
3. **Servicios compartidos:** integrar cuentas, autorización y persistencia PostgreSQL, sustituyendo la capa provisional de almacenamiento local por el servicio compartido.
4. **Tickets:** validar e integrar selección de imágenes, extracción y revisión. Realizar una prueba temprana con tickets de distintas calidades antes de consolidar la solución de lectura.
5. **Aplicación móvil:** conectar los mismos servicios y reglas, adaptar navegación y formularios e incorporar cámara.
6. **Validación del conjunto:** comprobar privacidad, cálculos y actualización entre plataformas, y pulir la experiencia.

React con JavaScript y Vite es la tecnología elegida para la web; React Native es la elegida para la aplicación móvil. La lógica compartida debe mantener las mismas reglas de categorías, importes y períodos.

### Base y desarrollo de la web

La base utiliza la plantilla oficial de Vite para React con JavaScript. Incluye el montaje de React, un componente `App` inicial, estilos mínimos y la configuración de análisis de código de la plantilla. Las dependencias y sus versiones resueltas se registran en `package.json` y `package-lock.json`.

El usuario desarrollará progresivamente las pantallas y funciones a mano para recuperar práctica. Las ayudas automáticas se limitarán al alcance solicitado en cada tarea. La preparación de la base no implica que el panel aprobado, los gráficos o las integraciones ya estén implementados.

Los estilos visuales de cada componente se definen en su archivo `.css` correspondiente, incluidos los colores, tipografías, leyendas y tooltips de los gráficos. Los archivos JSX conservan la estructura, la lógica y la configuración geométrica que necesita Recharts para dibujar, como los márgenes internos, radios y dimensiones del gráfico.

Los archivos de la web están en la raíz del repositorio y en `src/`. Las instrucciones completas de ejecución y la explicación de cada archivo se encuentran en [README.md](./README.md).

| Comando | Uso |
| --- | --- |
| `npm install` | Instalar las dependencias al preparar una copia del proyecto. |
| `npm run dev` | Iniciar Vite para desarrollar en el navegador. |
| `npm run build` | Generar los archivos de producción en `dist/`. |
| `npm run preview` | Revisar localmente una compilación existente. |
| `npm run lint` | Revisar el código con Oxlint. |

Vite proporciona el servidor de desarrollo y transforma y empaqueta JavaScript, JSX, CSS y recursos de la aplicación. React renderiza la interfaz en el navegador. La base actual no necesita variables de entorno; se documentarán cuando se añadan servicios que las requieran.

### Desarrollo y pruebas de la aplicación móvil

La app móvil puede probarse desde la computadora mediante un dispositivo virtual:

- **Android:** un emulador configurado con Android Studio y las herramientas del SDK de Android.
- **iOS:** un simulador configurado con Xcode en macOS.
- **Dispositivo físico:** un teléfono con la aplicación de desarrollo instalada, para validar el comportamiento real y la cámara de los tickets.

Expo es la propuesta de entorno para facilitar el desarrollo con React Native; todavía no se incorporó al repositorio. Si se adopta, Expo Go permite realizar pruebas iniciales compatibles con sus módulos incluidos. Para una app propia y las integraciones nativas que lo requieran se utilizará una compilación de desarrollo, cuya configuración se definirá al crear el proyecto móvil.

Con el proyecto Expo y el dispositivo de desarrollo configurados, `npx expo start` inicia el servidor de desarrollo. Desde su terminal se puede abrir Android con `a`, iOS con `i` o utilizar el código QR para acceder desde un teléfono compatible. Los emuladores requieren sus herramientas nativas instaladas y configuradas; el acceso desde un teléfono depende del cliente y de la conectividad configurados.

Las pruebas en simuladores y emuladores se complementan con un dispositivo real para la captura de tickets. El simulador de iOS no dispone de cámara. Ejecutar una vista web por sí sola no verifica el comportamiento nativo de Android o iOS.

Referencias: [inicio de desarrollo con Expo](https://docs.expo.dev/get-started/start-developing/), [emulador de Android](https://docs.expo.dev/workflow/android-studio-emulator/), [simulador de iOS](https://docs.expo.dev/workflow/ios-simulator/) y [compilaciones de desarrollo](https://docs.expo.dev/develop/development-builds/introduction/).

## 11. Criterios de aceptación de la primera versión

- Una cuenta permite acceder a los mismos gastos desde web y móvil.
- Cada usuario puede operar exclusivamente sobre sus propios datos e imágenes.
- La carga manual exige los campos obligatorios y admite una nota opcional.
- Un ticket genera un único gasto confirmado, con una categoría general elegida por el usuario.
- Los errores de lectura permiten corregir o completar la información antes de guardar.
- El historial permite consultar, filtrar, editar y eliminar registros.
- Una edición o eliminación modifica correctamente las sumas de los períodos afectados.
- Las barras y las tortas coinciden con los registros confirmados y sus filtros.
- Los períodos respetan los días reales de cada mes y los años bisiestos; las barras semanales incluyen todos los gastos del mes una sola vez y conservan el total mensual.
- A igualdad de período y filtros, los resultados numéricos de web y móvil coinciden.
- Los cambios confirmados desde una plataforma aparecen en la otra al actualizar sus datos.
- Las operaciones fallidas se informan y sus reintentos no crean gastos duplicados.
- Los períodos vacíos y los fallos de red o procesamiento tienen estados comprensibles.
- La web respeta la distribución, paleta y estilo aprobados, y se adapta a pantallas pequeñas.
- La versión final de la app se conecta a los servicios reales definidos para el proyecto; la demostración visual utiliza datos ficticios claramente identificados.

## 12. Decisiones pendientes

| Tema | Qué falta definir |
| --- | --- |
| Tecnología web | React, JavaScript, Vite y Recharts confirmados. Definir la navegación cuando se aborde esa función. |
| Tecnología móvil | React Native confirmado. Evaluar la propuesta de Expo y definir las versiones compatibles y los sistemas operativos de lanzamiento. |
| Servicios compartidos | Proveedor PostgreSQL, API, autorización, almacenamiento y alojamiento web. Supabase es una opción evaluada. |
| Autenticación | Proveedor, método de registro y políticas de sesión y recuperación. |
| Lectura de tickets | Tecnología, precisión esperada, consumo y costo del procesamiento. |
| Moneda | Moneda única que utilizará la primera versión. |
| Semanas y fechas | Confirmar la propuesta de semanas de lunes a domingo, limitadas al mes seleccionado, y el tratamiento de fechas y zonas horarias. Los días reales del mes se obtienen mediante cálculo de calendario. |
| Actualización entre plataformas | Estrategia y frecuencia de actualización de las pantallas abiertas. |
| Archivos | Formatos, tamaño máximo, conservación y eliminación de imágenes. |
| Datos eliminados y respaldo | Recuperación de gastos, conservación, copias y eliminación de cuentas y datos. |
| Operación y publicación | Entornos, presupuesto, dominio y distribución móvil. |

El objetivo es comenzar con una infraestructura de costo acotado y aprovechar planes gratuitos cuando se ajusten a las necesidades. Los límites y precios se verificarán al elegir cada servicio; no existe todavía un proveedor contratado ni un costo de operación comprometido.

## 13. Mantenimiento de esta documentación

Este documento debe actualizarse cuando se acuerden cambios de alcance, diseño, reglas de negocio o arquitectura. Las decisiones pendientes se reemplazarán por la elección realizada y su motivo cuando corresponda.

La documentación debe distinguir siempre las funciones previstas, las implementadas y las demostradas únicamente en el prototipo.
