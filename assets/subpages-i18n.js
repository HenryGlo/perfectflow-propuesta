/* PerfectFlow — Subpages i18n (ES / EN)
 * Covers /pilates/, /academias/, /servicios/, /creadores/, and /landing-incluida.html.
 * Priority: ?lang=en|es -> localStorage('pf_lang') -> browser navigator.language.
 */
(() => {
  'use strict';

  const detectLang = () => {
    const q = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
    if (q === 'en' || q === 'es') return q;
    try {
      const saved = localStorage.getItem('pf_lang');
      if (saved === 'en' || saved === 'es') return saved;
    } catch (_) {}
    const nav = (navigator.language || 'en').toLowerCase();
    return nav.startsWith('es') ? 'es' : 'en';
  };

  const EN = {
    'Software para estudios de Pilates | PerfectFlow': 'Pilates & Wellness Studio Software | PerfectFlow',
    'CRM para academias y mentorías | PerfectFlow': 'CRM for Academies & Coaching | PerfectFlow',
    'CRM para servicios profesionales | PerfectFlow': 'CRM for Professional Services | PerfectFlow',
    'CRM para creadores e influencers | PerfectFlow': 'CRM for Creators & Influencers | PerfectFlow',
    'Landing gratis con PerfectFlow — tu web incluida en la suscripción': 'Free Landing Page with PerfectFlow — Included in Your Plan',

    // Shared Nav & Footer
    'Soluciones': 'Solutions',
    'Beneficios': 'Benefits',
    'Clientes': 'Customers',
    'Planes': 'Pricing',
    'Solicitar una demo': 'Request a demo',
    'Quiero probar PerfectFlow': 'Get started with PerfectFlow',
    'Ver cómo funciona': 'See how it works',
    '15 días gratis': '15-day guided trial',
    'después de una reunión con nuestro equipo.': 'after a quick call with our team.',
    'Vista conceptual · Datos ilustrativos': 'Product preview · Illustrative data',
    'MENOS COMPLEJIDAD, MÁS NEGOCIO': 'LESS BUSYWORK, MORE BUSINESS',
    'PERFECTFLOW APP': 'PERFECTFLOW APP',
    'Ver aplicación en App Store ↗': 'View on the App Store ↗',
    'PerfectFlow · Mi espacio': 'PerfectFlow · My space',
    'Ejemplo de experiencia móvil configurable': 'Configurable mobile app preview',
    '✦ PerfectFlow Intelligence': '✦ PerfectFlow Intelligence',
    'Un sistema que aprende a adaptarse a tu forma de trabajar.': 'A system that learns to adapt to how you work.',
    'Estamos desarrollando una nueva experiencia para que puedas describir lo que necesitas y PerfectFlow prepare configuraciones, vistas y automatizaciones compatibles. Siempre con las reglas de tu negocio y el acompañamiento de nuestro equipo.':
      'We are building a new experience where you describe what you need and PerfectFlow prepares compatible setups, views, and automations — always following your business rules with our team by your side.',
    'PerfectFlow Intelligence está en desarrollo. La prueba de 15 días corresponde a las funcionalidades de PerfectFlow disponibles al momento de la activación.':
      'PerfectFlow Intelligence is in active development. Trials include all PerfectFlow features available at activation.',
    'Conoce PerfectFlow Intelligence →': 'Explore PerfectFlow Intelligence →',
    'HISTORIAS REALES': 'REAL STORIES',
    'Conoce la experiencia de nuestros clientes.': 'Hear from businesses running on PerfectFlow.',
    'Leer testimonio completo': 'Read full story',
    'ACOMPAÑAMIENTO HUMANO': 'HUMAN SUPPORT',
    'Empezamos contigo, no con un formulario interminable.': 'We start with you — not an endless form.',
    '15 días para probarlo': '15 days to try it',
    '15 días': '15 days',
    'Gratis para descubrir cómo PerfectFlow puede transformar tu negocio.': 'Free to discover how PerfectFlow can transform your business.',
    'Reserva una reunión de 30 minutos con nuestro equipo. Conocemos tus necesidades y, después de la reunión, coordinamos la activación de tu prueba gratuita.':
      'Book a 30-minute call with our team. We learn how you work and help you get your workspace up and running.',
    'Agendar mi reunión': 'Book my call',
    'PREGUNTAS FRECUENTES': 'FREQUENTLY ASKED QUESTIONS',
    'Antes de empezar.': 'Before you start.',
    '¿Cuándo comienzan los 15 días gratis?': 'When does the 15-day trial start?',
    'Después de la reunión con nuestro equipo, coordinamos la activación de tu prueba.':
      'Right after our call, we coordinate the activation of your trial workspace.',
    '¿Qué planes ofrece PerfectFlow?': 'What plans does PerfectFlow offer?',
    'Consulta los': 'See our',
    'planes y precios vigentes': 'current plans & pricing',
    '. Te ayudaremos a elegir el que mejor se adapte a tu negocio.': '. We will help you pick the right fit for your business.',
    'Pilates': 'Wellness & Pilates',
    'Academias': 'Academies',
    'Creadores': 'Creators',
    'Servicios': 'Services',
    'Contacto': 'Contact',
    'Condiciones del servicio': 'Terms of Service',
    'Política de privacidad': 'Privacy Policy',
    'Acuerdo de encargo (DPA)': 'Data Processing Addendum (DPA)',
    'Subencargados': 'Subprocessors',
    'Eliminación de datos': 'Data Deletion',
    'PerfectFlow es construido y operado por Code Flakes LLC · perfectflow.cloud.':
      'PerfectFlow is built and operated by Code Flakes LLC · perfectflow.cloud.',
    '15 días gratis · Agendar demo': 'Start now · Book a demo',

    // Pilates / Wellness & Fitness
    'PARA ESTUDIOS DE PILATES Y BIENESTAR': 'FOR PILATES & WELLNESS STUDIOS',
    'Más movimiento.': 'More movement.',
    'Menos administración.': 'Less admin.',
    'Tus alumnas reservan sus clases, compran paquetes y consultan sus sesiones. Tú disfrutas de un estudio más organizado, sin gestionar cada reserva por WhatsApp.':
      'Your members book classes, buy packages, and check remaining sessions on their own — so you run a calmer studio without juggling every booking on WhatsApp.',
    'Mi estudio · Hoy': 'My studio · Today',
    'Clases de hoy': "Today's classes",
    'Reservas': 'Bookings',
    'Renovaciones': 'Renewals',
    'Pilates grupal': 'Group Pilates',
    '5 / 6 plazas': '5 / 6 spots',
    'Clase privada': 'Private session',
    'Confirmada': 'Confirmed',
    '4 / 6 plazas': '4 / 6 spots',
    'Tu estudio no debería depender de un chat.': 'Your studio should not depend on a chat thread.',
    'Una reserva en WhatsApp, otra en una hoja de cálculo y un paquete pendiente de renovar. PerfectFlow reúne esa información en una misma operación.':
      'One booking in WhatsApp, another in a spreadsheet, and a package waiting to renew. PerfectFlow brings your entire operation into one place.',
    'Reservas que se gestionan solas': 'Bookings that run themselves',
    'Ofrece a tus alumnas una página de reservas y una app para consultar disponibilidad, reservar y cancelar según tus reglas.':
      'Give your members a booking page and mobile app to check availability, book, and cancel under your rules.',
    'Paquetes bajo control': 'Packages under control',
    'Consulta sesiones disponibles, vencimientos, compras y renovaciones sin revisar conversaciones una por una.':
      'Track remaining credits, expirations, purchases, and renewals without digging through chat history.',
    'Una agenda compartida': 'One shared schedule',
    'Organiza horarios, instructores y clases grupales o privadas con una vista clara de las próximas actividades.':
      'Organize schedules, instructors, and group or private classes with a clear view of what is coming up.',
    'Más visibilidad de tus ingresos': 'Clear visibility into revenue',
    'Revisa ventas, pagos pendientes y actividad de tu estudio para tomar decisiones con información centralizada.':
      'Review sales, pending payments, and studio activity in one place so every decision is backed by real numbers.',
    'Tus alumnas tienen su propio espacio.': 'Your members get their own space.',
    'Consultar el paquete, revisar las sesiones disponibles y hacer una reserva desde su teléfono, según las reglas de tu estudio.':
      'Check their package, see remaining sessions, and book classes right from their phone according to your studio rules.',
    'Mi próxima clase': 'My next class',
    'Próximamente': 'Upcoming',
    'Pilates · Jueves 10:00': 'Pilates · Thu 10:00 AM',
    'Mi actividad': 'My activity',
    'Paquete · 2 de 4 sesiones disponibles': 'Package · 2 of 4 sessions left',
    'El acompañamiento del equipo ha sido excelente. El sistema se ha adaptado a nuestras necesidades mientras crece el negocio y nos han encantado las mejoras visuales.':
      'The team’s support has been outstanding. The platform has adapted to our needs as our studio grows, and we love the visual polish.',
    'Fidelia, en representación del equipo de Lumavitae': 'Fidelia, on behalf of the Lumavitae team',
    'Estudio de pilates · pilateslumavitae.com': 'Pilates studio · pilateslumavitae.com',
    'En Lumavitae empezamos con PerfectFlow desde el principio y eso nos permitió arrancar con todo en orden. Lo que más nos ayuda es que las personas pueden comprar sus paquetes, reservar y cancelar sus clases por su cuenta, sin esperar una respuesta nuestra por WhatsApp. ¡Incluso mientras estamos durmiendo pueden comprar! Eso nos libera muchísimo, y también podemos consultar los resúmenes de ventas.':
      'At Lumavitae we started with PerfectFlow from day one, which kept everything organized from the start. What helps us most is that members can buy packages, book, and cancel classes on their own without waiting for a WhatsApp reply — they even buy while we sleep! It frees up so much time, and we can check sales summaries anytime.',
    'Conocemos tu estudio': 'We learn your studio',
    'Revisamos horarios, clases, paquetes y las reglas que utilizas.': 'We review your schedules, classes, packages, and studio rules.',
    'Preparamos tu espacio': 'We tailor your workspace',
    'Acordamos la configuración inicial y te mostramos cómo funcionará.': 'We set up your initial configuration and walk you through how everything works.',
    'Después de la reunión, disfruta de 15 días gratis para explorar PerfectFlow con nuestro equipo.':
      'After our call, enjoy 15 free days to explore PerfectFlow with our team.',
    '¿Puedo definir cuántas personas entran por clase?': 'Can I set capacity limits per class?',
    'Sí, PerfectFlow permite configurar las reglas y capacidad de las reservaciones de tu negocio.':
      'Yes — PerfectFlow lets you configure booking rules and spot capacity for every class.',
    '¿Mis alumnas pueden reservar por su cuenta?': 'Can my members book on their own?',
    'Sí, mediante la experiencia de reservas y la aplicación, según la configuración acordada.':
      'Yes, through your online booking page and the mobile app, following your rules.',

    // Academies & Coaching
    'PARA ACADEMIAS, MENTORÍAS Y FORMADORES': 'FOR ACADEMIES, COACHES & EDUCATORS',
    'De la primera conversación': 'From the first conversation',
    'a la próxima generación.': 'to the next cohort.',
    'Gestiona prospectos, inscripciones, alumnos y mentorías en un solo lugar. Tu equipo sabe a quién contactar, quién está inscrito y qué necesita cada alumno.':
      'Manage leads, enrollments, students, and coaching sessions in one place. Your team always knows who to follow up with, who is enrolled, and what each student needs.',
    'Admisiones · Mi academia': 'Admissions · My academy',
    'Prospectos': 'Leads',
    'Llamadas': 'Calls',
    'Inscritos': 'Enrolled',
    'Nuevas': 'New',
    'En seguimiento': 'Following up',
    'Confirmadas': 'Confirmed',
    'Nuevo': 'New',
    'Por contactar': 'To contact',
    'Laura · Mentoría': 'Laura · Coaching',
    'Demo agendada': 'Demo booked',
    'Inscrito': 'Enrolled',
    'Camila · Programa': 'Camila · Program',
    'Bienvenida': 'Welcome sent',
    'Tu equipo enseña. No debería perseguir hojas de cálculo.': 'Your team teaches. They should not chase spreadsheets.',
    'Cuando cada setter, mentor o responsable utiliza su propia lista, se pierden oportunidades y contexto. Una operación conectada facilita el seguimiento desde el primer contacto.':
      'When every setter, coach, or manager works off their own spreadsheet, leads and context slip through the cracks. One connected workspace keeps follow-ups tight from day one.',
    'No pierdas el próximo alumno': 'Never miss the next student',
    'Organiza prospectos y conversaciones, asigna responsables y consulta las oportunidades en cada etapa.':
      'Organize leads and conversations, assign owners, and track opportunities at every stage.',
    'Inscripciones con contexto': 'Enrollments with full context',
    'Centraliza datos, compras, cursos y seguimiento de alumnos en fichas adaptadas a tu modelo.':
      'Centralize student details, purchases, courses, and follow-ups in records tailored to your program.',
    'Tu equipo, alineado': 'Keep your team aligned',
    'Configura vistas y permisos para que cada persona consulte la información que necesita.':
      'Configure views and role permissions so everyone sees exactly what they need.',
    'Seguimiento sin repetir tareas': 'Follow-ups without busywork',
    'Configura comunicaciones, recordatorios y automatizaciones basadas en las reglas de tu academia.':
      'Set up communications, reminders, and automations based on your academy’s rules.',
    'Cada persona tiene su propio espacio.': 'Everyone gets their own space.',
    'El equipo consulta tareas, fichas y próximas llamadas desde el teléfono; los alumnos acceden a las experiencias que habilites para ellos.':
      'Your team checks tasks, profiles, and upcoming calls from their phone; students access the mobile experiences you enable for them.',
    'Mi jornada': 'My day',
    '12:00 · Mentoría': '12:00 · Coaching call',
    'Seguimiento · 3 tareas pendientes': 'Follow-up · 3 pending tasks',
    'Lo que más valoramos es cómo el equipo ha adaptado el CRM a nuestra forma de trabajar, especialmente desde el celular, que es lo que más utilizamos.':
      'What we value most is how the team adapted the CRM to the way we work — especially on mobile, which is what we use most.',
    'Antes de utilizar PerfectFlow no teníamos un CRM y perdíamos las bases de datos de nuestros ciclos de ventas. No podíamos dar seguimiento a los leads ni conservar una visión clara de las oportunidades ganadas y perdidas.':
      'Before PerfectFlow we had no CRM and kept losing sales cycle databases. We could not follow up on leads or keep a clear view of won and lost deals.',
    'Lo que más valoramos es cómo el equipo ha adaptado el CRM a nuestra forma de trabajar, especialmente desde el celular, que es lo que más utilizamos. Han incorporado etiquetas y preparado funcionalidades como los correos de cumpleaños para nuestras alumnas, teniendo en cuenta nuestro modelo de negocio.':
      'What we value most is how the team adapted the CRM to how we work, especially on mobile. They added tags and workflows like birthday emails for our students tailored to our exact model.',
    'El equipo ha sido sumamente paciente y resolutivo con nuestros requerimientos, que no han sido pocos. También nos ha acompañado para adaptar procesos a nuestra operación en la Unión Europea, siempre con la mejor actitud ante nuestras dudas y sugerencias.':
      'The team has been remarkably patient and solution-oriented with our many requests, including adapting processes for our European Union operations.',
    'Y lo mejor es el tiempo de respuesta: es excelente. En experiencias anteriores con otras empresas de tecnología o desarrolladores, los retrasos en las entregas afectaban nuestros objetivos. Con PerfectFlow hemos recibido respuestas muy rápidas y una atención que valoramos muchísimo.':
      'Best of all is their response time. With previous tech vendors, delays hurt our goals; with PerfectFlow we always get fast responses and genuine care.',
    'Entendemos tu modelo': 'We learn your model',
    'Revisamos tu proceso comercial, programas y roles.': 'We review your sales pipeline, programs, and team roles.',
    'Diseñamos la operación': 'We design your workspace',
    'Acordamos el pipeline, las fichas y las automatizaciones iniciales.': 'We set up your pipeline, student profiles, and initial automations.',
    'Después de la reunión, activa tu prueba gratuita y explora tu nueva forma de trabajar.':
      'After our call, activate your free trial and explore your new workflow.',
    '¿Puedo usarlo para ventas y alumnos?': 'Can I use it for both sales and students?',
    'Sí. El mismo sistema puede gestionar prospectos, inscripciones y registros de alumnos mediante modelos y procesos adaptados.':
      'Yes. One workspace handles leads, enrollments, and student records with custom modules and stages.',
    '¿Puedo personalizar las etapas comerciales?': 'Can I customize my pipeline stages?',
    'Sí, PerfectFlow permite adaptar modelos, campos y flujos según el negocio.':
      'Yes — PerfectFlow lets you tailor modules, fields, and workflows to your business.',
    '¿Qué ocurre después de la demo?': 'What happens after the demo?',
    'Coordinamos tu prueba de 15 días gratis con el equipo.': 'We activate your 15-day free trial together with our team.',

    // Professional Services
    'PARA PROFESIONALES Y EMPRESAS DE SERVICIOS': 'FOR PROFESSIONALS & SERVICE BUSINESSES',
    'Tu experiencia importa.': 'Your expertise matters.',
    'El resto, en orden.': 'Everything else, organized.',
    'Centraliza clientes, citas, servicios, proyectos y seguimiento. PerfectFlow se adapta a tu operación para que puedas dedicar más tiempo a atender a tus clientes.':
      'Centralize clients, appointments, services, projects, and follow-ups. PerfectFlow adapts to your workflow so you can spend more time serving clients.',
    'Mi operación · Hoy': 'My operations · Today',
    'Citas': 'Appointments',
    'Clientes activos': 'Active clients',
    'Pendientes': 'Pending',
    'Consulta inicial': 'Initial consultation',
    'Revisión de proyecto': 'Project review',
    'Pendiente': 'Pending',
    'Seguimiento': 'Follow-up',
    'Menos información dispersa. Más continuidad.': 'Less scattered info. More continuity.',
    'Cada servicio tiene un contexto. Reúne citas, historial y tareas para que tu equipo pueda continuar donde quedó.':
      'Every client has context. Bring appointments, history, and tasks together so anyone on your team can pick up right where you left off.',
    'Clientes en una sola ficha': 'Every client in one profile',
    'Consulta datos e historial de tus servicios mediante registros adaptados a tu empresa.':
      'View client details and full service history in records tailored to your business.',
    'Agenda bajo control': 'Scheduling under control',
    'Organiza reuniones, citas y actividades con reglas de reservación acordes a tu operación.':
      'Organize meetings, appointments, and activities with booking rules that match your operation.',
    'Procesos que se adaptan a ti': 'Workflows built around you',
    'Configura campos, etapas, relaciones y vistas en lugar de adaptar tu trabajo a un sistema rígido.':
      'Configure custom fields, stages, relations, and views instead of forcing your team into a rigid tool.',
    'Seguimiento consistente': 'Consistent follow-up',
    'Centraliza comunicaciones, tareas y recordatorios utilizando automatizaciones compatibles.':
      'Centralize communications, tasks, and reminders with automated rules.',
    'Tu jornada, desde cualquier lugar.': 'Your day, from anywhere.',
    'Consulta las próximas citas y el contexto de tus clientes en una aplicación que se adapta a tu empresa.':
      'Check upcoming appointments and client context from a mobile app that adapts to your business.',
    'Próxima cita': 'Next appointment',
    '11:30 · Revisión': '11:30 · Review',
    'Clientes · 4 seguimientos pendientes': 'Clients · 4 pending follow-ups',
    'El sistema ha ido evolucionando con nosotros y se adapta a lo que necesitamos a medida que crecemos.':
      'The platform has evolved with us and keeps adapting to what we need as we grow.',
    'Antes de contar con PerfectFlow (Hitech), en Feet&Shoes llevábamos la información de forma manual y cada sede trabajaba de manera diferente: algunas utilizaban Excel y otras registros escritos. Eso complicaba encontrar los estudios, las plantillas y el historial de un paciente, especialmente cuando se atendía en otra ciudad.':
      'Before PerfectFlow, at Feet&Shoes we tracked everything manually across locations — some used Excel, others paper notes — making it hard to find patient studies and history across cities.',
    'Con el sistema podemos compartir y consultar la información entre nuestras sedes y aliados. Si un paciente tiene un nuevo estudio, una modificación o una nueva plantilla, podemos acceder a esa información sin tener que estar preguntando entre sedes. Esto nos ha facilitado muchísimo la gestión.':
      'Now we share and access records seamlessly across all locations and partners. Whenever a patient has a new study or adjustment, every clinic sees it instantly.',
    'También nos ha resultado muy útil la actualización del email marketing, porque ahora podemos modificar nosotros mismos los correos y adaptarlos a cumpleaños, promociones y nuevas estrategias. El sistema ha ido evolucionando con nosotros y se adapta a lo que necesitamos a medida que crecemos.':
      'Automated emails have also been huge — we edit templates ourselves for birthdays, promotions, and campaigns as the platform evolves with our growth.',
    'La experiencia con el equipo ha sido muy gratificante desde el primer día. Escucharon nuestras ideas y necesidades, nos acompañaron durante el desarrollo y la implementación, y siguen pendientes de cada actualización. Son responsables, profesionales y nos explican todo con claridad. Esa confianza nos hace querer seguir trabajando con ellos en nuevos desarrollos. Los recomendamos al 100 %.':
      'Working with the team has been rewarding from day one. They listened to our needs, guided implementation, and stay responsive on every update. 100% recommended.',
    'Conocemos tus servicios': 'We learn your services',
    'Revisamos tus procesos, información y citas.': 'We review your processes, records, and scheduling.',
    'Adaptamos tu espacio': 'We tailor your workspace',
    'Acordamos las herramientas y reglas que necesitas.': 'We set up the modules and rules you need.',
    'Después de reunirnos, coordinamos una prueba gratuita de 15 días.': 'After our call, we activate your 15-day free trial.',
    '¿Puedo adaptar los campos a mi profesión?': 'Can I customize fields for my profession?',
    'Sí. PerfectFlow permite definir campos y modelos según tus necesidades.': 'Yes — you can define custom fields and modules for your exact workflow.',
    '¿Puedo trabajar con mi equipo?': 'Can I collaborate with my team?',
    'Sí. Los planes incluyen distintas capacidades de usuarios y permisos.': 'Yes. Plans support multiple users with granular roles and permissions.',
    '¿Cómo solicito la prueba?': 'How do I start a trial?',
    'Agenda una reunión con nosotros y coordinamos la activación de los 15 días gratis.': 'Book a quick call with us and we will set up your 15-day free trial.',

    // Creators & Influencers
    'PARA CREADORES, INFLUENCERS Y NEGOCIOS DIGITALES': 'FOR CREATORS, INFLUENCERS & DIGITAL BUSINESSES',
    'Tu audiencia.': 'Your audience.',
    'Tu marca. Tu negocio.': 'Your brand. Your business.',
    'Convierte mensajes, propuestas y colaboraciones en una operación organizada. Centraliza las marcas con las que trabajas, las campañas y las oportunidades sin perder tu esencia creativa.':
      'Turn DMs, proposals, and brand deals into an organized business. Track brands, campaigns, and deliverables in one place without losing your creative flow.',
    'Mi negocio creativo': 'My creator business',
    'Colaboraciones': 'Collaborations',
    'Oportunidades': 'Opportunities',
    'Entregas': 'Deliverables',
    'Propuesta': 'Proposal',
    'Por responder': 'Needs reply',
    'Negociación': 'Negotiation',
    'Revisar acuerdo': 'Review deal',
    'Modo': 'Mode',
    'Entrega próxima': 'Due soon',
    'Crear contenido ya es un trabajo. Gestionarlo no debería ser otro.': 'Creating content is already a full-time job. Managing deals shouldn’t be another.',
    'Una propuesta por Instagram, un correo con condiciones, un proyecto por entregar. Organiza cada oportunidad con su contexto y próximos pasos.':
      'A pitch in Instagram DMs, terms in an email, a deliverable due Friday. Keep every opportunity organized with full context and next steps.',
    'Cada colaboración, en su lugar': 'Every brand deal in one place',
    'Crea fichas adaptadas a marcas, acuerdos y campañas, con etapas de seguimiento y datos relevantes para tu negocio.':
      'Create tailored records for brands, deals, and campaigns with pipeline stages and custom fields.',
    'Conversaciones que se convierten en oportunidades': 'Conversations that turn into deals',
    'Conecta las cuentas compatibles de Instagram y WhatsApp para centralizar el seguimiento de tus contactos, según sus permisos.':
      'Connect Instagram and WhatsApp to centralize contact follow-ups in one inbox.',
    'Tus proyectos y tus tiempos': 'Your deliverables, on time',
    'Consulta entregas, reuniones y tareas pendientes en vistas que se adaptan a tu forma de trabajar.':
      'Track deliverables, calls, and tasks in views that match how you work.',
    'Tu negocio más allá de las redes': 'Your business beyond social media',
    'Conecta tu página, comunicaciones y pagos compatibles para organizar productos, servicios o colaboraciones.':
      'Connect your landing page, automated emails, and payments to run products, services, or sponsorships.',
    'Lleva tu negocio contigo.': 'Take your business with you.',
    'Consulta marcas, tareas, contactos y próximos compromisos en tu móvil. Tu espacio se adapta a los datos y procesos de tu negocio.':
      'Check brands, tasks, contacts, and upcoming commitments right from your phone.',
    'Próxima entrega': 'Next deliverable',
    'Campaña · Studio Norte': 'Campaign · Studio Norte',
    'Revisar propuesta · Hoy': 'Review proposal · Today',
    'Durante la implementación, mi experiencia con el equipo ha sido muy positiva: son profesionales y cualificados, y me inspiran a seguir mejorando y optimizando mis procesos.':
      'Throughout implementation, working with the team has been fantastic — skilled professionals who inspire me to keep optimizing my processes.',
    'Productor musical y compositor venezolano, dos veces nominado al Latin Grammy.':
      'Music producer & composer, two-time Latin Grammy nominee.',
    'Antes de utilizar PerfectFlow, en Oldtape gestionábamos la comunicación, el feedback y la captación de forma manual, sin una organización ni una dirección claras. El proyecto nació espontáneamente y así fuimos manejando los procesos al inicio.':
      'Before PerfectFlow, at Oldtape we handled client communication, feedback, and leads manually with no clear structure.',
    'De PerfectFlow, lo que más me ha resultado útil hasta ahora es poder conectar la web con el correo y una plataforma de pagos. Esa conexión me ha ayudado con las modalidades de pago, las respuestas y el seguimiento.':
      'What has been most valuable is connecting our website, automated emails, and payments in one place — transforming how we handle payments, replies, and follow-ups.',
    'Conocemos tu negocio creativo': 'We learn your creative workflow',
    'Revisamos cómo recibes propuestas, cierras acuerdos y organizas campañas.': 'We review how you receive pitches, close deals, and manage campaigns.',
    'Configuramos tu espacio': 'We configure your workspace',
    'Definimos las etapas, contactos y vistas más útiles para ti.': 'We set up the stages, contacts, and views that fit you best.',
    'Después de la reunión con el equipo, descubre PerfectFlow durante 15 días gratis.': 'After our call, try PerfectFlow free for 15 days.',
    '¿Necesito ser una agencia?': 'Do I need to be an agency?',
    'No. PerfectFlow se adapta a profesionales independientes, creadores y equipos.': 'No — PerfectFlow works great for solo creators, independent pros, and teams alike.',
    '¿Puedo conectar Instagram?': 'Can I connect Instagram?',
    'La integración depende de la disponibilidad, los permisos y el tipo de cuenta de Meta.': 'Yes, for eligible Meta professional accounts with the required permissions.',
    '¿PerfectFlow publica o negocia todo por mí?': 'Does PerfectFlow post or negotiate deals for me?',
    'No prometemos gestionar acuerdos automáticamente. Puedes organizar y automatizar procesos compatibles, manteniendo el control.':
      'You stay in full control — PerfectFlow helps you organize deals and automate follow-ups without taking over your voice.',

    // Landing Incluida
    'Saltar al contenido': 'Skip to content',
    'Organización': 'Organization',
    'Organizar mi negocio': 'Organize my business',
    'Incluida, no es un extra': 'Included, not an add-on',
    '¿Necesitas una landing en condiciones? Va gratis.': 'Need a real landing page? It’s included free.',
    'Si contratas PerfectFlow, LandingHub te construye la landing con tu dominio y tu marca, y viene incluida con la suscripción.':
      'When you subscribe to PerfectFlow, LandingHub builds your landing page with your domain and brand — included in your plan.',
    'Tu dominio, tu logo y tus colores': 'Your domain, your logo, and your brand colors',
    'Formularios y reservas caen directo en PerfectFlow': 'Forms and bookings flow straight into PerfectFlow',
    'Escrita para tu negocio, no una plantilla con tu nombre cambiado': 'Written for your business — not a generic template with your name swapped in',
    'La quiero': 'Get started',
    'Landing profesional': 'Professional landing page',
    'con tu suscripción a PerfectFlow': 'with your PerfectFlow subscription',
    'tunegocio.com': 'yourbusiness.com',
    'Tu negocio, con tu dominio.': 'Your business, on your domain.',
    'Tu historia, tus servicios y un botón de reserva que habla con PerfectFlow.':
      'Your story, your services, and a booking button wired straight into PerfectFlow.',
    'Reservar ahora': 'Book now',
    'Tu negocio ya tiene suficiente movimiento. Ahora necesita organización.':
      'Your business already has momentum. Now it needs structure.',
    'Cuéntanos cómo trabajas hoy y te mostramos cómo organizarlo en PerfectFlow.':
      'Tell us how you work today and we’ll show you how to run it in PerfectFlow.',
    'Crecer sin cargar más': 'Grow without the chaos',
    'sin letra chica': 'no fine print',
    'Una plataforma seria para negocios con personalidad.': 'A serious platform for businesses with personality.',
    '(arroba)': '@',
    'Plataforma': 'Platform',
    'Visibilidad': 'Visibility',
    'Landing gratis': 'Free landing page',
    'PerfectFlow es construido y operado por Code Flakes LLC · perfectflow.cloud · Instagram, TikTok, WhatsApp, Gmail y las demás son marcas de sus respectivos dueños; cada integración se usa con la cuenta del cliente.':
      'PerfectFlow is built and operated by Code Flakes LLC · perfectflow.cloud · Instagram, TikTok, WhatsApp, Gmail and others are trademarks of their respective owners; each integration runs on the customer’s own account.',
  };

  const lang = detectLang();
  try { localStorage.setItem('pf_lang', lang); } catch (_) {}

  const translateTextNodes = (root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const raw = node.nodeValue;
      const trimmed = raw.replace(/\s+/g, ' ').trim();
      if (trimmed && Object.prototype.hasOwnProperty.call(EN, trimmed)) {
        const leading = raw.match(/^\s*/)[0];
        const trailing = raw.match(/\s*$/)[0];
        node.nodeValue = leading + EN[trimmed] + trailing;
      }
    }
  };

  const applyEn = () => {
    document.documentElement.lang = 'en';
    if (EN[document.title]) document.title = EN[document.title];
    translateTextNodes(document.body);
    // Update legal links to English versions when available
    document.querySelectorAll('a[href]').forEach((a) => {
      const h = a.getAttribute('href');
      if (h === '/terminos/' || h === 'terminos/') a.setAttribute('href', '/terms/');
      else if (h === '/privacidad/' || h === 'privacidad/') a.setAttribute('href', '/privacy/');
      else if (h === '/dpa/' || h === 'dpa/') a.setAttribute('href', '/en/dpa/');
      else if (h === '/subprocessors/' || h === 'subprocessors/') a.setAttribute('href', '/en/subprocessors/');
      else if (h === '/eliminacion-de-datos/' || h === 'eliminacion-de-datos/') a.setAttribute('href', '/data-deletion/');
    });
  };

  const injectSwitcher = () => {
    // Only inject if page doesn't already have a language switcher
    if (document.querySelector('.lang, .pf-lang-switch')) return;
    const nav = document.querySelector('.navlinks, header nav, .nav');
    if (!nav) return;
    const u = new URL(location.href);
    const other = lang === 'en' ? 'es' : 'en';
    u.searchParams.set('lang', other);
    const wrap = document.createElement('a');
    wrap.className = 'pf-lang-switch';
    wrap.href = u.pathname + u.search + u.hash;
    wrap.setAttribute('aria-label', lang === 'en' ? 'Cambiar a Español' : 'Switch to English');
    wrap.style.cssText =
      'display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:999px;border:1px solid #e4e2ec;background:#faf9fd;color:#161622;font-size:12.5px;font-weight:600;text-decoration:none;white-space:nowrap;';
    wrap.innerHTML = lang === 'en' ? '🇪🇸 ES' : '🇬🇧 EN';
    wrap.addEventListener('click', (e) => {
      e.preventDefault();
      try { localStorage.setItem('pf_lang', other); } catch (_) {}
      location.href = wrap.href;
    });
    nav.appendChild(wrap);
  };

  const run = () => {
    if (lang === 'en') applyEn();
    injectSwitcher();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
