/**
 * Case-study copy per project and language. Only what the brief defines is written now;
 * architecture, endpoints, tests and decisions are documented when each project is built.
 */
import type { Lang } from '../i18n/index.ts'
import type { ProjectSlug } from './projects.ts'

export interface CaseStudyCopy {
  overview: string
  problem: string
  objective: string
  users: string
  features: readonly string[]
  flow: readonly string[]
}

type CaseStudies = Record<Lang, Record<ProjectSlug, CaseStudyCopy>>

export const caseStudies: CaseStudies = {
  en: {
    taskflow: {
      overview: 'A lightweight Kanban board for small teams: tasks move between columns by drag and drop, with priorities, labels and due dates, backed by Supabase: PostgreSQL with Row Level Security, so each visitor works in a private demo board.',
      problem: 'Small teams often track work in chats or spreadsheets, where status, owners and deadlines get lost.',
      objective: 'Demonstrate CRUD operations, relational data modelling and application logic in a complete full-stack product.',
      users: 'Small teams and individuals organising project work.',
      features: ['Create, edit and delete tasks', 'Drag and drop between columns', 'Status, priority and labels', 'Due dates', 'Search and filters', 'Dashboard summary', 'Form validation and empty states', 'Data persisted in PostgreSQL'],
      flow: ['Open the board in demo mode', 'Create a task with priority, labels and a due date', 'Drag it across columns as work progresses', 'Search or filter to focus', 'Check the dashboard summary'],
    },
    stockroom: {
      overview: 'A compact inventory manager: products with SKUs and categories, stock entries and exits with a full movement history, and low-stock warnings.',
      problem: 'Small shops lose track of stock when entries and exits are written down in different places.',
      objective: 'Show real data operations on Supabase and PostgreSQL, protected by Row Level Security policies.',
      users: 'Small businesses and storerooms managing physical stock.',
      features: ['Create, edit and delete products', 'SKUs and categories', 'Stock levels', 'Stock entries and exits', 'Movement history', 'Low-stock warnings', 'Search and filters', 'CSV export'],
      flow: ['Add a product with SKU, category and minimum stock', 'Record entries and exits', 'Review the movement history', 'Act on low-stock warnings', 'Export the inventory to CSV'],
    },
    leadspace: {
      overview: 'A lightweight CRM: contacts and companies, leads and opportunities moving through pipeline stages on a board, with notes and follow-up dates.',
      problem: 'Sales follow-ups slip when contacts, deals and next steps live in separate tools.',
      objective: 'Demonstrate business logic and relational modelling in PostgreSQL, with pipeline rules enforced by the database.',
      users: 'Freelancers and small sales teams.',
      features: ['Contacts and companies', 'Leads and opportunities', 'Pipeline stages on a Kanban board', 'Notes', 'Follow-up dates', 'Search and filters', 'Dashboard metrics'],
      flow: ['Add a company and its contacts', 'Open an opportunity', 'Move it through the pipeline stages', 'Log notes and set the next follow-up', 'Read the pipeline metrics'],
    },
    slot: {
      overview: 'An appointment scheduler: visitors pick an available slot on a calendar and book it; an admin view confirms or cancels, and overlapping bookings are impossible.',
      problem: 'Booking by message leads to double bookings and time-zone mistakes.',
      objective: 'Handle dates, time zones and overlap prevention correctly with Supabase.',
      users: 'Small service providers and their clients.',
      features: ['Calendar', 'Available time slots', 'Booking creation', 'Booking confirmation and cancellation', 'Appointment states', 'Admin view', 'Overlapping reservation prevention', 'Date and time validation'],
      flow: ['Choose a day on the calendar', 'Pick an available slot', 'Confirm the booking', 'The admin confirms or cancels it', 'A cancelled slot becomes available again'],
    },
    ledger: {
      overview: 'A personal finance tracker that runs entirely in the browser: income and expenses by category, monthly budgets, summaries and charts. It never connects to a bank.',
      problem: 'Spending is hard to see month to month without tidy categories and simple charts.',
      objective: 'Demonstrate data visualisation and local persistence with IndexedDB, with demo data clearly labelled.',
      users: 'People tracking their own money.',
      features: ['Income and expense transactions', 'Categories', 'Monthly budgets', 'Monthly summaries and balance', 'Charts', 'Filters and date ranges', 'CSV export', 'Storage that persists in the browser'],
      flow: ['Start from labelled demo data or a blank ledger', 'Add transactions by category', 'Set monthly budgets', 'Compare months in the charts', 'Export to CSV'],
    },
    forma: {
      overview: 'A design system: design tokens, light and dark themes and fifteen React components, documented with live previews and copyable code.',
      problem: 'Interfaces drift when every screen restyles its own buttons and inputs.',
      objective: 'Demonstrate component architecture, interface consistency and accessibility documentation.',
      users: 'Developers and designers building consistent interfaces.',
      features: ['Buttons, inputs, selects, checkboxes, radio buttons and switches', 'Modals, toasts, tooltips and alerts', 'Cards, navigation, tables, tabs and dropdowns', 'Design tokens for colour, type, spacing and radius', 'Light and dark themes', 'Component variants with interactive previews', 'Copyable code snippets', 'Accessibility notes for each component'],
      flow: ['Browse the tokens', 'Open a component', 'Try its variants in the live preview', 'Copy the code', 'Read its accessibility notes'],
    },
    objects: {
      overview: 'An editorial online storefront: catalogue, product detail, cart and wishlist, ending in a clearly labelled simulated checkout. No real payment is processed.',
      problem: 'Online shops often bury products under clutter; a calm editorial layout lets the product lead.',
      objective: 'Build a complete shopping flow on Supabase and PostgreSQL, with prices always computed on the server, behind an editorial interface.',
      users: 'Visitors browsing a small demo catalogue of design objects.',
      features: ['Product catalogue and detail', 'Search, filters, sorting and categories', 'Shopping cart with quantity controls', 'Wishlist', 'Simulated checkout, clearly labelled', 'Order summary and confirmation page'],
      flow: ['Browse or search the catalogue', 'Open a product', 'Add it to the cart or the wishlist', 'Adjust quantities', 'Finish the simulated checkout and see the confirmation'],
    },
    resolve: {
      overview: 'A compact support desk: customers open tickets and agents assign, comment and resolve them, with authentication and database permissions on Supabase.',
      problem: 'Support requests sent by email get lost, duplicated or left without an owner.',
      objective: 'Demonstrate authentication and row-level permissions across a complete support workflow.',
      users: 'Small support teams and their customers.',
      features: ['Ticket creation', 'Categories, priority and status', 'Comments', 'Assignment', 'Search and filters', 'Ticket detail', 'Resolution workflow', 'Dashboard'],
      flow: ['A customer opens a ticket', 'An agent takes and assigns it', 'Both sides comment', 'The agent resolves it', 'The dashboard shows open and resolved work'],
    },
    endpoint: {
      overview: 'A small REST client: build a request with method, URL, headers and body, send it, and read the status, body, headers and timing. A sample API comes with it, written once and runnable both in the browser and as a Supabase Edge Function.',
      problem: 'Learning and testing APIs needs a light tool and a predictable API to practise on.',
      objective: 'Demonstrate HTTP fundamentals: methods, status codes, validation, error responses and API documentation.',
      users: 'Developers learning or testing REST APIs.',
      features: ['GET, POST, PUT, PATCH and DELETE', 'URL, headers and request body', 'Response status, body, headers and time', 'Error handling', 'Request history', 'Sample API with validation and documented errors', 'Requests limited to the demo API by default'],
      flow: ['Pick a method and an endpoint', 'Add headers and a body', 'Send the request', 'Read the status, headers, body and timing', 'Repeat it from the history'],
    },
    pulse: {
      overview: 'An analytics dashboard: KPI cards, charts, tables and period comparisons, with filters by time and category and CSV import and export.',
      problem: 'Raw CSV exports are hard to read; a focused dashboard turns them into answers.',
      objective: 'Demonstrate analytical interface design and data handling, including loading, empty and error states.',
      users: 'People who need quick answers from tabular data.',
      features: ['KPI cards', 'Charts and tables', 'Time and category filters', 'Date ranges and period comparison', 'CSV upload and export', 'Responsive visualisations', 'Loading, empty and error states'],
      flow: ['Start from labelled sample data or upload a CSV', 'Set the date range', 'Filter by category', 'Compare periods', 'Export the result'],
    },
    statusly: {
      overview: 'An uptime and latency monitor for HTTP APIs: scheduled checks, uptime percentages, response-time charts and an incident history, with a live mode on Supabase and a local mode that checks from the browser.',
      problem: 'A single failed request is not an outage, and teams still need to know quickly when an API is really down.',
      objective: 'Show a monitoring product end to end: validated input, safe server-side checks, derived statistics and an accessible dashboard.',
      users: 'Developers and small teams who run HTTP APIs.',
      features: ['Up to 8 monitors with method, expected status, timeout and interval', 'Dashboard with overall status, uptime, p95 latency and incident count', 'Response-time chart with failed checks marked', 'Incidents derived from data: two failed checks in a row open one', 'Check now, pause, edit and delete with confirmation', 'Light, dark and system themes, in English and Spanish'],
      flow: ['Add a monitor with its URL, method and interval', 'Read the dashboard status and the last checks', 'Open a monitor for its chart, latency and incidents', 'Run a check now or pause it', 'Review the incident history'],
    },
    focus: {
      overview: 'A Pomodoro timer with a task list, session history and statistics. The clock is computed from the start time, so it stays correct in a background tab, and state survives a reload.',
      problem: 'Timers that count ticks drift in background tabs, and statistics often count sessions that never finished.',
      objective: 'Demonstrate a correct timer, persistent state and statistics that count only what really happened.',
      users: 'People who work in focused sessions.',
      features: ['Focus, short break and long break phases', 'Task list with a selected task per session', 'A session is recorded only when its timer reaches zero', 'Statistics: today, day streak, minutes per day and totals by task', 'CSV export and history clearing with confirmation', 'Keyboard shortcuts, chime and optional notifications'],
      flow: ['Add tasks and select one', 'Start a focus session', 'Take the break when the timer ends', 'Review the day in the statistics', 'Export the history to CSV'],
    },
    jsonlab: {
      overview: 'A developer toolkit to format, validate, compare and explore JSON in the browser, built on a Monaco editor and a strict JSON parser that reports where every error is.',
      problem: 'Many JSON tools silently change data: they round large numbers, drop duplicate keys or hide where a syntax error is.',
      objective: 'Demonstrate a code editor wired to a parser that never changes the data by accident.',
      users: 'Developers who handle JSON every day.',
      features: ['Format, minify and sort keys', 'Syntax and JSON Schema validation with line and column', 'Structural comparison of two documents', 'Collapsible tree with search and copyable paths', 'Warnings for duplicate keys and numbers that lose precision', 'Open a local file up to 2 MB, with nothing uploaded'],
      flow: ['Paste or open a JSON document', 'Format it or read the errors', 'Validate it against a schema', 'Compare it with another version', 'Explore it in the tree'],
    },
    splitmini: {
      overview: 'An expense splitter for groups: record who paid what, see who owes whom and settle up in the fewest payments, with money handled as whole minor units.',
      problem: 'Shared costs turn into long chains of small debts that nobody can read.',
      objective: 'Demonstrate correct money handling, a balance engine with minimal transfers and a database where totals cannot be made inconsistent.',
      users: 'Friends, housemates and travellers who share costs.',
      features: ['Groups of 2 to 12 people in 8 currencies', 'Equal or exact-amount splits that always add up', 'Balances per person, never by colour alone', 'Settle up with the fewest payments', 'History with confirmed deletion', 'Totals enforced by the database function'],
      flow: ['Create a group and add the people', 'Add expenses with a payer and a split', 'Read the balances', 'Record the suggested payments', 'Check that everyone is even'],
    },
    linkly: {
      overview: 'A URL shortener: create short links with an optional alias, follow them to count clicks, and manage each one from a panel. The redirect runs in the browser because the demo is hosted on a static site.',
      problem: 'Long addresses are hard to share, and a shortener that accepts any input can be abused.',
      objective: "Demonstrate careful handling of untrusted input and a database where visitors can resolve a link but cannot read anyone else's data.",
      users: 'People who share links and want to see how often they are followed.',
      features: ['Optional custom alias or a random code', 'Only http and https destinations are accepted', 'Links to the app itself and reserved aliases are refused', 'Click counts with a 7-day chart, with no IP or user agent stored', 'Switch off, edit the destination and delete with confirmation', '20 links per user, enforced by the database'],
      flow: ['Paste a long address and choose an alias', 'Copy the short link', 'Open it to be redirected and counted', 'Read the clicks in the panel', 'Switch the link off or delete it'],
    },
  },
  es: {
    taskflow: {
      overview: 'Un tablero Kanban liviano para equipos pequeños: las tareas pasan entre columnas arrastrando y soltando, con prioridad, etiquetas y fechas límite, sobre Supabase: PostgreSQL con Row Level Security, para que cada visitante trabaje en un tablero de demostración privado.',
      problem: 'Muchos equipos pequeños siguen su trabajo en chats o planillas, donde se pierden el estado, los responsables y los plazos.',
      objective: 'Demostrar operaciones CRUD, modelado relacional y lógica de aplicación en un producto full-stack completo.',
      users: 'Equipos pequeños y personas que organizan trabajo por proyectos.',
      features: ['Crear, editar y eliminar tareas', 'Arrastrar y soltar entre columnas', 'Estado, prioridad y etiquetas', 'Fechas límite', 'Búsqueda y filtros', 'Resumen en un panel', 'Validación de formularios y estados vacíos', 'Datos guardados en PostgreSQL'],
      flow: ['Abrir el tablero en modo demo', 'Crear una tarea con prioridad, etiquetas y fecha límite', 'Moverla entre columnas a medida que avanza', 'Buscar o filtrar para enfocarse', 'Revisar el resumen del panel'],
    },
    stockroom: {
      overview: 'Un gestor de inventario compacto: productos con SKU y categorías, entradas y salidas de stock con historial completo de movimientos, y alertas de stock bajo.',
      problem: 'Las tiendas pequeñas pierden el control del stock cuando las entradas y salidas se anotan en lugares distintos.',
      objective: 'Mostrar operaciones reales sobre Supabase y PostgreSQL, protegidas con políticas de Row Level Security.',
      users: 'Pequeños negocios y bodegas que manejan stock físico.',
      features: ['Crear, editar y eliminar productos', 'SKU y categorías', 'Niveles de stock', 'Entradas y salidas de stock', 'Historial de movimientos', 'Alertas de stock bajo', 'Búsqueda y filtros', 'Exportación a CSV'],
      flow: ['Agregar un producto con SKU, categoría y stock mínimo', 'Registrar entradas y salidas', 'Revisar el historial de movimientos', 'Actuar ante las alertas de stock bajo', 'Exportar el inventario a CSV'],
    },
    leadspace: {
      overview: 'Un CRM liviano: contactos y empresas, leads y oportunidades que avanzan por las etapas de un pipeline en un tablero, con notas y fechas de seguimiento.',
      problem: 'Los seguimientos de ventas se pierden cuando contactos, negocios y próximos pasos viven en herramientas separadas.',
      objective: 'Demostrar lógica de negocio y modelado relacional en PostgreSQL, con las reglas del embudo aplicadas por la base de datos.',
      users: 'Freelancers y equipos de ventas pequeños.',
      features: ['Contactos y empresas', 'Leads y oportunidades', 'Etapas del pipeline en un tablero Kanban', 'Notas', 'Fechas de seguimiento', 'Búsqueda y filtros', 'Métricas en un panel'],
      flow: ['Agregar una empresa y sus contactos', 'Abrir una oportunidad', 'Moverla por las etapas del pipeline', 'Registrar notas y fijar el próximo seguimiento', 'Leer las métricas del pipeline'],
    },
    slot: {
      overview: 'Un sistema de reservas: quien visita elige un horario disponible en el calendario y lo reserva; una vista de administración confirma o cancela, y no se pueden superponer reservas.',
      problem: 'Reservar por mensajes provoca reservas duplicadas y errores de zona horaria.',
      objective: 'Manejar correctamente fechas, zonas horarias y la prevención de superposiciones con Supabase.',
      users: 'Prestadores de servicios pequeños y sus clientes.',
      features: ['Calendario', 'Horarios disponibles', 'Creación de reservas', 'Confirmación y cancelación', 'Estados de la cita', 'Vista de administración', 'Prevención de reservas superpuestas', 'Validación de fechas y horas'],
      flow: ['Elegir un día en el calendario', 'Escoger un horario disponible', 'Confirmar la reserva', 'La administración la confirma o la cancela', 'Un horario cancelado vuelve a quedar disponible'],
    },
    ledger: {
      overview: 'Un control de finanzas personales que funciona completamente en el navegador: ingresos y gastos por categoría, presupuestos mensuales, resúmenes y gráficos. Nunca se conecta a un banco.',
      problem: 'Sin categorías ordenadas ni gráficos simples, cuesta ver el gasto mes a mes.',
      objective: 'Demostrar visualización de datos y persistencia local con IndexedDB, con los datos de demostración claramente rotulados.',
      users: 'Personas que llevan sus propias cuentas.',
      features: ['Transacciones de ingresos y gastos', 'Categorías', 'Presupuestos mensuales', 'Resúmenes mensuales y saldo', 'Gráficos', 'Filtros y rangos de fechas', 'Exportación a CSV', 'Datos que persisten en el navegador'],
      flow: ['Partir de datos de demostración rotulados o de un registro vacío', 'Agregar transacciones por categoría', 'Definir presupuestos mensuales', 'Comparar meses en los gráficos', 'Exportar a CSV'],
    },
    forma: {
      overview: 'Un sistema de diseño: tokens, temas claro y oscuro y quince componentes React, documentados con vistas previas en vivo y código para copiar.',
      problem: 'Las interfaces se desordenan cuando cada pantalla redefine sus propios botones y campos.',
      objective: 'Demostrar arquitectura de componentes, consistencia de interfaz y documentación de accesibilidad.',
      users: 'Desarrolladores y diseñadores que construyen interfaces consistentes.',
      features: ['Botones, campos, selects, checkboxes, radios y switches', 'Modales, toasts, tooltips y alertas', 'Tarjetas, navegación, tablas, pestañas y menús desplegables', 'Tokens de color, tipografía, espaciado y radio', 'Temas claro y oscuro', 'Variantes con vista previa interactiva', 'Fragmentos de código para copiar', 'Notas de accesibilidad por componente'],
      flow: ['Recorrer los tokens', 'Abrir un componente', 'Probar sus variantes en la vista previa', 'Copiar el código', 'Leer sus notas de accesibilidad'],
    },
    objects: {
      overview: 'Una tienda online editorial: catálogo, detalle de producto, carrito y lista de deseos, que termina en un checkout simulado y claramente rotulado. No se procesa ningún pago real.',
      problem: 'Muchas tiendas online esconden los productos entre ruido visual; un diseño editorial tranquilo deja que el producto lidere.',
      objective: 'Construir un flujo de compra completo sobre Supabase y PostgreSQL, con los precios calculados siempre en el servidor, detrás de una interfaz editorial.',
      users: 'Visitantes que recorren un pequeño catálogo de demostración de objetos de diseño.',
      features: ['Catálogo y detalle de producto', 'Búsqueda, filtros, orden y categorías', 'Carrito con control de cantidades', 'Lista de deseos', 'Checkout simulado, claramente rotulado', 'Resumen del pedido y página de confirmación'],
      flow: ['Recorrer o buscar en el catálogo', 'Abrir un producto', 'Agregarlo al carrito o a la lista de deseos', 'Ajustar cantidades', 'Terminar el checkout simulado y ver la confirmación'],
    },
    resolve: {
      overview: 'Una mesa de ayuda compacta: los clientes abren tickets y los agentes los asignan, comentan y resuelven, con autenticación y permisos en la base de datos de Supabase.',
      problem: 'Las solicitudes de soporte enviadas por email se pierden, se duplican o quedan sin responsable.',
      objective: 'Demostrar autenticación y permisos por fila a lo largo de un flujo de soporte completo.',
      users: 'Equipos de soporte pequeños y sus clientes.',
      features: ['Creación de tickets', 'Categorías, prioridad y estado', 'Comentarios', 'Asignación', 'Búsqueda y filtros', 'Detalle del ticket', 'Flujo de resolución', 'Panel'],
      flow: ['Un cliente abre un ticket', 'Un agente lo toma y lo asigna', 'Ambas partes comentan', 'El agente lo resuelve', 'El panel muestra el trabajo abierto y resuelto'],
    },
    endpoint: {
      overview: 'Un cliente REST pequeño: armas una petición con método, URL, cabeceras y cuerpo, la envías y lees el estado, el cuerpo, las cabeceras y el tiempo. Incluye una API de ejemplo, escrita una sola vez y ejecutable tanto en el navegador como en una Edge Function de Supabase.',
      problem: 'Para aprender y probar APIs hace falta una herramienta liviana y una API predecible con la que practicar.',
      objective: 'Demostrar fundamentos de HTTP: métodos, códigos de estado, validación, respuestas de error y documentación de la API.',
      users: 'Desarrolladores que aprenden o prueban APIs REST.',
      features: ['GET, POST, PUT, PATCH y DELETE', 'URL, cabeceras y cuerpo de la petición', 'Estado, cuerpo, cabeceras y tiempo de respuesta', 'Manejo de errores', 'Historial de peticiones', 'API de ejemplo con validación y errores documentados', 'Peticiones limitadas a la API de demostración por defecto'],
      flow: ['Elegir un método y un endpoint', 'Agregar cabeceras y un cuerpo', 'Enviar la petición', 'Leer el estado, las cabeceras, el cuerpo y el tiempo', 'Repetirla desde el historial'],
    },
    pulse: {
      overview: 'Un panel de analítica: tarjetas de KPI, gráficos, tablas y comparación de períodos, con filtros por tiempo y categoría e importación y exportación CSV.',
      problem: 'Los CSV exportados en bruto son difíciles de leer; un panel enfocado los convierte en respuestas.',
      objective: 'Demostrar diseño de interfaces analíticas y manejo de datos, incluidos los estados de carga, vacío y error.',
      users: 'Personas que necesitan respuestas rápidas a partir de datos tabulares.',
      features: ['Tarjetas de KPI', 'Gráficos y tablas', 'Filtros por tiempo y categoría', 'Rangos de fechas y comparación de períodos', 'Carga y exportación de CSV', 'Visualizaciones responsivas', 'Estados de carga, vacío y error'],
      flow: ['Partir de datos de ejemplo rotulados o cargar un CSV', 'Definir el rango de fechas', 'Filtrar por categoría', 'Comparar períodos', 'Exportar el resultado'],
    },
    statusly: {
      overview: 'Un monitor de disponibilidad y latencia para APIs HTTP: revisiones programadas, porcentajes de uptime, gráficos de tiempo de respuesta e historial de incidentes, con un modo en vivo sobre Supabase y un modo local que revisa desde el navegador.',
      problem: 'Una sola petición fallida no es una caída, y aun así los equipos necesitan saber rápido cuándo una API realmente está caída.',
      objective: 'Mostrar un producto de monitoreo de punta a punta: entrada validada, revisiones seguras desde el servidor, estadísticas derivadas y un panel accesible.',
      users: 'Desarrolladores y equipos pequeños que operan APIs HTTP.',
      features: ['Hasta 8 monitores con método, estado esperado, tiempo límite e intervalo', 'Panel con estado general, uptime, latencia p95 y cantidad de incidentes', 'Gráfico de tiempo de respuesta con las revisiones fallidas marcadas', 'Incidentes derivados de los datos: dos fallos seguidos abren uno', 'Revisar ahora, pausar, editar y eliminar con confirmación', 'Temas claro, oscuro y del sistema, en inglés y español'],
      flow: ['Agregar un monitor con su URL, método e intervalo', 'Leer el estado del panel y las últimas revisiones', 'Abrir un monitor para ver su gráfico, latencia e incidentes', 'Revisar ahora o pausarlo', 'Consultar el historial de incidentes'],
    },
    focus: {
      overview: 'Un temporizador Pomodoro con lista de tareas, historial de sesiones y estadísticas. El reloj se calcula desde la hora de inicio, así que sigue correcto en una pestaña en segundo plano, y el estado sobrevive a una recarga.',
      problem: 'Los temporizadores que cuentan ticks se desfasan en pestañas en segundo plano, y las estadísticas suelen contar sesiones que nunca terminaron.',
      objective: 'Demostrar un temporizador correcto, estado persistente y estadísticas que cuentan solo lo que realmente ocurrió.',
      users: 'Personas que trabajan en sesiones de enfoque.',
      features: ['Fases de enfoque, descanso corto y descanso largo', 'Lista de tareas con una tarea seleccionada por sesión', 'Una sesión se registra solo cuando su temporizador llega a cero', 'Estadísticas: hoy, racha de días, minutos por día y totales por tarea', 'Exportación a CSV y borrado del historial con confirmación', 'Atajos de teclado, sonido y notificaciones opcionales'],
      flow: ['Agregar tareas y seleccionar una', 'Iniciar una sesión de enfoque', 'Tomar el descanso cuando termina el temporizador', 'Revisar el día en las estadísticas', 'Exportar el historial a CSV'],
    },
    jsonlab: {
      overview: 'Un set de herramientas para desarrolladores para formatear, validar, comparar y explorar JSON en el navegador, construido sobre un editor Monaco y un parser JSON estricto que informa dónde está cada error.',
      problem: 'Muchas herramientas de JSON cambian los datos sin avisar: redondean números grandes, descartan claves duplicadas o esconden dónde está un error de sintaxis.',
      objective: 'Demostrar un editor de código conectado a un parser que nunca cambia los datos por accidente.',
      users: 'Desarrolladores que manejan JSON todos los días.',
      features: ['Formatear, minificar y ordenar claves', 'Validación de sintaxis y de JSON Schema con línea y columna', 'Comparación estructural de dos documentos', 'Árbol plegable con búsqueda y rutas copiables', 'Avisos por claves duplicadas y números que pierden precisión', 'Abrir un archivo local de hasta 2 MB, sin subir nada'],
      flow: ['Pegar o abrir un documento JSON', 'Formatearlo o leer los errores', 'Validarlo contra un esquema', 'Compararlo con otra versión', 'Explorarlo en el árbol'],
    },
    splitmini: {
      overview: 'Un divisor de gastos para grupos: registra quién pagó qué, mira quién le debe a quién y salda con la menor cantidad de pagos, con el dinero manejado en unidades enteras.',
      problem: 'Los gastos compartidos se convierten en largas cadenas de pequeñas deudas que nadie entiende.',
      objective: 'Demostrar manejo correcto del dinero, un motor de balances con transferencias mínimas y una base de datos donde los totales no pueden quedar inconsistentes.',
      users: 'Amigos, compañeros de casa y viajeros que comparten gastos.',
      features: ['Grupos de 2 a 12 personas en 8 monedas', 'Divisiones equitativas o por montos exactos que siempre suman', 'Balances por persona, nunca solo con color', 'Saldar con la menor cantidad de pagos', 'Historial con eliminación confirmada', 'Totales garantizados por la función de la base de datos'],
      flow: ['Crear un grupo y agregar a las personas', 'Agregar gastos con quien pagó y la división', 'Leer los balances', 'Registrar los pagos sugeridos', 'Comprobar que todos quedan a mano'],
    },
    linkly: {
      overview: 'Un acortador de URLs: crea enlaces cortos con alias opcional, ábrelos para contar clics y administra cada uno desde un panel. La redirección se hace en el navegador porque la demo está en un sitio estático.',
      problem: 'Las direcciones largas son difíciles de compartir, y un acortador que acepta cualquier entrada puede ser mal usado.',
      objective: 'Demostrar manejo cuidadoso de entradas no confiables y una base de datos donde quien visita puede resolver un enlace pero no leer los datos de nadie más.',
      users: 'Personas que comparten enlaces y quieren ver cuántas veces se abren.',
      features: ['Alias propio opcional o un código aleatorio', 'Solo se aceptan destinos http y https', 'Se rechazan los enlaces a la propia app y los alias reservados', 'Conteo de clics con gráfico de 7 días, sin guardar IP ni user agent', 'Apagar, editar el destino y eliminar con confirmación', '20 enlaces por usuario, garantizados por la base de datos'],
      flow: ['Pegar una dirección larga y elegir un alias', 'Copiar el enlace corto', 'Abrirlo para ser redirigido y contado', 'Leer los clics en el panel', 'Apagar el enlace o eliminarlo'],
    },
  },
}
