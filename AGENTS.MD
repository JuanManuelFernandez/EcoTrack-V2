# Instrucciones para trabajar en EcoTrack

## 1. Propósito y alcance

Estas instrucciones se aplican al trabajo en este repositorio. Antes de modificarlo, leer [DOCUMENTS.MD](./DOCUMENTS.MD) y revisar su estado actual.

`DOCUMENTS.MD` es la referencia del producto: explica sus funciones, alcance, reglas y diseño aprobado. Este archivo define cómo colaborar e implementar cambios.

Las instrucciones explícitas del usuario para la tarea actual tienen prioridad sobre las convenciones de estos documentos. Si una decisión del usuario cambia el producto, reflejarla también en la documentación pertinente.

## 2. Cómo comenzar una tarea

1. Confirmar la carpeta de trabajo y revisar el estado de Git.
2. Leer las instrucciones aplicables y la documentación relacionada con el cambio.
3. Inspeccionar los archivos existentes antes de proponer una estructura o modificar código.
4. Identificar qué está implementado y qué solo aparece en el prototipo o en la planificación.
5. Ejecutar el trabajo autorizado con el menor alcance que resuelva completamente la necesidad.
6. Verificar el resultado y explicar los cambios y cualquier limitación relevante.

Preferir `rg` para buscar archivos y texto. Aprovechar las herramientas existentes en el proyecto antes de agregar otras.

En la etapa inicial, el repositorio contiene documentación. Leer estos archivos no implica una orden de crear la aplicación. Cuando el usuario solicite implementar una función o una etapa, avanzar dentro de ese alcance sin pedir confirmaciones rutinarias.

## 3. Alcance y decisiones técnicas

- Priorizar la primera versión descrita en `DOCUMENTS.MD` y trabajar por etapas.
- Comenzar por la web adaptable a móvil, siguiendo la interfaz aprobada.
- Utilizar React con JavaScript y Vite para la web, y React Native para la aplicación móvil, conforme a la decisión del usuario. Expo es una propuesta todavía no incorporada.
- El usuario quiere desarrollar las pantallas y funciones a mano para recuperar práctica. Preparar bases y ayudas concretas cuando las solicite, manteniendo una estructura sencilla y sin adelantar funcionalidades fuera de la tarea autorizada.
- Mantener identificables las decisiones pendientes y las hipótesis de implementación.
- PostgreSQL es la base prevista; su alojamiento y la integración todavía requieren definición.
- Supabase y los proveedores mencionados en la planificación son opciones evaluadas, no dependencias ya adoptadas.
- Revisar el estado del repositorio antes de elegir frameworks, bibliotecas o herramientas.
- Cuando una decisión técnica esté dentro de la tarea autorizada, resolverla con criterio y documentar las elecciones relevantes. Consultar cuando falte una definición del producto que cambie el comportamiento, se amplíe sustancialmente el alcance o se asuma un costo no autorizado.
- Verificar la documentación oficial vigente antes de introducir un servicio o una dependencia y al evaluar precios, cuotas o requisitos de publicación.
- Evitar nuevas funciones o dependencias que no aporten al objetivo solicitado.

## 4. Reglas esenciales del producto

- Cada ticket confirmado es un único gasto por el importe total.
- El usuario asigna una categoría general mediante un desplegable.
- La primera versión no identifica ni clasifica productos individuales del ticket.
- La extracción de comercio, fecha e importe requiere revisión antes de guardar.
- La carga manual debe seguir disponible si la lectura del ticket falla.
- Cada gasto y cada imagen pertenecen a un usuario concreto.
- La misma cuenta accede a los mismos datos desde web y móvil.
- Las dos plataformas deben compartir las reglas de importes, categorías, fechas y agrupación de gráficos.
- Calcular los días reales del mes y los años bisiestos con funciones de calendario; no introducir un servicio externo solo para obtener esta información.
- Mantener separadas la fecha del gasto y las marcas de creación o modificación.
- Usar aritmética decimal exacta o unidades monetarias mínimas para el dinero.
- Resolver la convención semanal y la moneda pendientes antes de fijar cálculos de producción.
- No incorporar como restricciones reales los importes, fechas o límites artificiales de la vista previa.

## 5. Diseño y experiencia

- Seguir la propuesta moderna aprobada y la especificación visual de `DOCUMENTS.MD`.
- Conservar la jerarquía: navegación, encabezado, período, tarjetas de resumen, gráficos y últimos gastos.
- Mantener la paleta neutra con acento menta y la tarjeta destacada del total.
- Utilizar la tipografía Manrope como referencia, con alternativas de sistema y pesos consistentes.
- Mantener iconos lineales coherentes, bordes discretos, esquinas redondeadas y sombras sutiles.
- Centralizar colores, espacios y radios en los recursos de estilo del proyecto cuando exista la aplicación.
- Integrar las funciones que faltan en el prototipo respetando la distribución aprobada.
- Adaptar la web a pantallas desde 320 px, evitando solapamientos y controles inaccesibles.
- Usar HTML semántico, etiquetas, foco visible, navegación por teclado y contraste legible.
- Representar carga, guardado, éxito, error y ausencia de datos con estados claros.
- Mantener los datos de demostración identificados y separados de los datos reales.
- Escribir la interfaz en español con voseo consistente y mensajes breves.
- Respetar la preferencia de movimiento reducido y evitar animaciones que dificulten el uso.

## 6. Organización e implementación

- Seguir las convenciones del código existente; definir una estructura simple cuando se autorice crear la base de la aplicación.
- Separar presentación, reglas de negocio y acceso a datos cuando la tecnología elegida lo permita.
- Reutilizar las reglas compartidas entre web y móvil para evitar diferencias en los resultados.
- Mantener componentes y funciones enfocados en una responsabilidad clara.
- Evitar abstracciones prematuras, reescrituras amplias y cambios de formato ajenos a la tarea.
- Comentar decisiones que no sean evidentes; mantener nombres claros y consistentes.
- Actualizar `DOCUMENTS.MD` cuando una decisión aprobada cambie alcance, diseño, arquitectura o reglas.
- Cuando existan cambios de esquema, conservarlos en migraciones versionadas con sus índices y permisos correspondientes.
- Documentar las instrucciones de ejecución y las variables de entorno cuando se incorpore código ejecutable.

## 7. Seguridad y datos

- Utilizar servicios y bibliotecas establecidos para autenticación y sesiones.
- Verificar autorización en el servidor o en las políticas de datos; ocultar elementos de la interfaz no protege registros.
- Probar que un usuario no pueda acceder a gastos o imágenes de otro, incluso con identificadores conocidos.
- Mantener fuera del repositorio contraseñas, tokens privados, archivos de credenciales y datos personales reales.
- Guardar secretos de desarrollo en variables de entorno o archivos locales `.env` y sus variantes; mantener su exclusión en `.gitignore`.
- Versionar `.gitignore`. Cuando se incorporen variables, mantener un `.env.example` con nombres y valores vacíos o ficticios, sin credenciales reales.
- Mantener las conexiones SQL y las credenciales privilegiadas fuera de los clientes web y móvil.
- Revisar qué variables se incluyen en los clientes compilados: un archivo excluido de Git no impide que una clave privada termine en el navegador o en la app si se utiliza en código del cliente.
- Las claves publicables permitidas por un proveedor requieren políticas de autorización correctas; no confundirlas con credenciales administrativas.
- Validar los datos recibidos y usar consultas parametrizadas o mecanismos equivalentes del acceso a datos.
- Validar archivos antes de procesarlos y conservar las imágenes con acceso privado.
- No registrar en diagnósticos sesiones, credenciales ni contenido privado de tickets.
- Diferenciar los entornos de desarrollo, prueba y producción cuando se creen.
- Hacer que los reintentos de guardado eviten duplicaciones.
- Informar los fallos de persistencia y permitir recuperarse sin perder innecesariamente lo ingresado.

## 8. Verificación

Realizar comprobaciones proporcionales al cambio y usar los comandos definidos por el proyecto cuando estén disponibles. No agregar dependencias ni suites de pruebas para cambios únicamente documentales o visuales de bajo impacto.

Cuando se implemente lógica funcional, priorizar pruebas que comprueben comportamiento y límites reales:

- Creación, corrección y eliminación de gastos, incluidos datos inválidos.
- Sumas, porcentajes y agrupaciones en los límites de semanas, meses y años.
- Períodos vacíos y cálculos monetarios exactos.
- Coincidencia de resultados entre interfaces para los mismos datos y filtros.
- Aislamiento entre usuarios y autorización de imágenes.
- Actualización de registros entre sesiones y manejo de fallos de red o reintentos.
- Revisión de tickets incompletos y alternativa de carga manual.

Para cambios visuales, revisar las pantallas afectadas en escritorio y móvil y comprobar que sus interacciones principales funcionen. Si una integración está simulada, indicarlo; una simulación no demuestra que el servicio real esté integrado.

Al modificar documentación, revisar coherencia, enlaces, nombres de archivo y separación entre decisiones confirmadas y pendientes.

## 9. Git y colaboración

- Preservar el trabajo del usuario y los cambios ajenos a la tarea.
- No descartar modificaciones ni ejecutar operaciones destructivas sobre Git sin autorización.
- Usar el prefijo `codex/` cuando sea necesario crear una rama, salvo indicación distinta del usuario.
- No crear commits, hacer push ni publicar entregas por el solo hecho de editar archivos; respetar el alcance autorizado en la conversación.
- Cuando el usuario solicite hacer push, queda autorizado el proceso completo para los cambios de la tarea: revisar los archivos, realizar las verificaciones pertinentes, preparar los cambios, redactar el mensaje y crear el commit, configurar el seguimiento de la rama si hace falta, enviar los commits al remoto correspondiente y verificar el resultado. Ejecutar ese flujo sin pedir confirmaciones intermedias rutinarias.
- Si se solicita una pull request, crearla como borrador salvo indicación contraria.
- Verificar los remotos antes de afirmar que existe acceso al repositorio en GitHub.
- Evitar mezclar implementaciones, refactorizaciones o modificaciones de documentación no relacionadas en un mismo cambio.

## 10. Comunicación de resultados

- Comunicarse en español, con explicaciones claras y concretas.
- En tareas extensas, compartir avances breves sobre hallazgos y decisiones relevantes.
- Pedir aclaraciones cuando sean necesarias para resolver una ambigüedad material; avanzar con lo que sea independiente de la respuesta.
- Al terminar, indicar qué cambió, cómo se verificó y qué permanece pendiente.
- Diferenciar acceso local, acceso remoto, implementación, prototipo y publicación.
- No afirmar que una función funciona, una prueba pasó o una integración existe sin evidencia de ello.
- Enlazar los archivos relevantes y señalar bloqueos reales sin convertirlos en requisitos adicionales para trabajos que puedan completarse.
