import virtus from '../assets/sites/virtus.png';
import asia from '../assets/sites/asia-motors.png';
import carino from '../assets/sites/con-carino.png';
import reafilm from '../assets/reafilm/reafilm.webp';
import proconcompat from '../assets/proconcompat/ventana.webp';

export type Lang = 'en' | 'es';

export const SITE = 'https://alejololer.is-a.dev';
export const person = {
  name: 'Carlos Alejandro Alemán Osorio',
  short: 'Carlos Alejandro Alemán',
  handle: 'Alejololer',
  email: 'acarlosaleman03@gmail.com',
  github: 'https://github.com/Alejololer',
  linkedin: 'https://www.linkedin.com/in/alejoaleman',
  city: 'Quito',
  country: 'EC',
};

const gh = (repo: string) => `${person.github}/${repo}`;

const shipped = {
  virtus: { file: 'virtus.exe', name: 'Virtus Estudio Jurídico', url: 'https://virtusestudiojuridico.com', img: virtus },
  asia: { file: 'asia_motors.exe', name: 'Asia Motors Importadora', url: 'https://asia-motors-eta.vercel.app', img: asia },
  carino: { file: 'con_carino.exe', name: 'Con Cariño', url: 'https://con-carino.vercel.app', img: carino },
};

export const t = {
  en: {
    meta: {
      title: 'Alejololer · Carlos Alejandro Alemán, Software Engineer',
      description: 'Software Engineer in Quito, Ecuador. Normal doesn\'t mean it has to stay that way: production web products with Django, Next.js, Astro and LLMs.',
    },
    nav: {
      other: 'ES', otherHref: '/es/', otherLabel: 'Leer en español', label: 'Sections',
      prev: 'Previous section', next: 'Next section', list: 'All sections',
    },
    hero: { lines: ['Normal', "doesn't mean", 'it has to stay', 'that way.'], punch: 'stay', scroll: "scroll ↓ (it's worth it)" },
    about: {
      title: 'I go looking for the friction people stopped noticing, and make it simple.',
      sub: 'Days into hours. Mostly with LLMs.',
      body: "I'm Carlos Alejandro Alemán, better known as Alejololer. I like getting to the root of a problem, fixing it without over-engineering, and making the fix look as good as it works. I'm a Software Engineer at Upstart 13, where I own auth, the data model and the frontend architecture of an AI platform built on the Claude Agent SDK. I've also built LLM features that turn messy client documents into structured data and cut drafting time from days to hours. On the side I design and ship websites for small businesses that actually get found, which mostly means turning tech-speak into plain language. I graduated from Escuela Politécnica Nacional. I'm Azure AZ-104 certified and a Claude Certified Developer.",
      term: [['name', 'Carlos Alejandro Alemán'], ['role', 'Junior Software Engineer @ Upstart 13'], ['stack', 'TypeScript · React · Django · LLMs · Azure'], ['location', 'Quito, Ecuador'], ['status', "just chillin'"]],
    },
    ikigai: {
      title: 'Why I do this.',
      sub: 'Everyday things should take less effort: making sense of your spending, having a website of your own, finding a lawyer in time.',
      items: [['passion', 'fixes that look the part'], ['mission', 'spotting what everyone else tunes out'], ['vocation', 'products people actually use'], ['profession', 'engineering with good judgment']],
    },
    exp: {
      title: 'Experience',
      items: [
        { when: 'Oct 2025 — now', role: 'Junior Software Engineer', org: 'Upstart 13', hook: 'Owns auth, the data model and the frontend architecture of an AI platform built on the Claude Agent SDK.', details: [
          'Own core areas of the AI platform: authentication and permissions, data model and APIs, and frontend architecture (TypeScript, React, Next.js, Prisma, PostgreSQL).',
          'Drive tickets from design to delivery with minimal oversight on a 5-person team, proposing technical solutions and reporting directly to product owners.',
          "Helped bring formal architecture design and clear product ownership into the team's development process.",
          'Built LLM features on the OpenAI API (Django, Next.js), extracting structured data from client documents and cutting drafting from days to hours; piloted with 2 clients.',
          'Stabilized failing Azure dev/test environments (env variables, logging), unblocking QA and team builds.',
          'After moving up to engineer, trained the next intern and handed off the onboarding platforms.',
        ] },
        { when: 'May 2025 — Oct 2025', role: 'Tech HR Intern', org: 'Upstart 13', hook: 'Built and owned the internal HR site: a custom WordPress + Moodle plugin with one login.', details: [
          'Built and owned the internal HR site, a WordPress and Moodle plugin for new-hire onboarding.',
          'Implemented unified login and progress sync between the intranet and Moodle.',
        ] },
        { when: '2025 — now', role: 'Freelance Web Developer', org: 'Independent', hook: 'Websites for local businesses, from first call to launch day.', details: [
          'Built and deployed websites for small businesses with Next.js and Astro on Vercel, managing each project directly with the client.',
        ] },
        { when: 'Aug 2024 — Apr 2025', role: 'Software Developer', org: 'Sagat Farm', hook: 'On call for software 4+ flower farms run on daily. ~30% less downtime, 20–40% faster queries.', details: [
          'Delivered 6+ web and mobile features for a floriculture operations system used daily by 4+ large flower farms in Ecuador; automated deployments with GitHub Actions.',
          'Was the on-call engineer for production issues, as intern and developer, fixing failures at the root cause. Cut downtime ~30% and sped up key queries 20–40% with refactors and parameterized SQL.',
          'Started as an intern (Aug–Oct 2024), named "Best Intern of the Cycle" and promoted to developer.',
        ] },
      ],
    },
    creds: {
      title: 'Credentials',
      items: [
        { k: 'B.Eng. Software Engineering', v: 'Escuela Politécnica Nacional · 2021–2026 · grade 28/30' },
        { k: 'Azure Administrator Associate (AZ-104)', v: 'Microsoft Certified · Oct 2026' },
        { k: 'Claude Certified Developer: Foundations', v: 'Anthropic · Oct 2026' },
      ],
    },
    service: null,
    shipped: {
      title: "Sites I've built",
      sub: 'Built to last. Designed to be noticed.',
      friction: 'friction',
      open: '[ open ]',
      items: [
        { ...shipped.virtus, tag: 'Law firm · Salcedo', hook: 'A law firm website that answers questions before the client even calls.', result: 'Showed up on Google for 106 different searches in its first two months (Search Console).', friction: 'needing a lawyer and not knowing who to call.', alt: 'Virtus Estudio Jurídico homepage' },
        { ...shipped.asia, tag: 'Vehicle importer · Ecuador · proposal', hook: 'Vehicles that go far, and a website that keeps up.', result: 'Catalog, EV savings calculator, test drives and quotes.', friction: 'a trip to the dealership just to compare and get a quote.', alt: 'Asia Motors Importadora homepage' },
        { ...shipped.carino, tag: 'Gift shop · Latacunga', hook: 'Strawberries, chocolate and a one-tap WhatsApp checkout.', result: 'Catalog + cart that sends the order to WhatsApp, with an admin panel.', friction: 'ordering a gift over ten messages back and forth.', alt: 'Con Cariño homepage' },
      ],
    },
    lab: {
      title: 'Side projects',
      caseStudy: 'case study',
      // an item with a `page` has a case study: it is highlighted. Keep those first
      items: [
        { name: 'ReaFilm', url: gh('ReaFilm'), page: '/reafilm/', img: reafilm, alt: 'A street at night developed with ReaFilm: the lamps glow red', desc: 'Android app that develops your photos as if they were shot on film: the glow of the lights, the grain and the paper print.', friction: 'filters that only imitate the colours of film.' },
        { name: 'ProConCompat', page: '/proconcompat/', img: proconcompat, alt: 'The ProConCompat window, in Spanish: connected by cable, ready to play', desc: 'Windows app that makes the Nintendo Switch Pro Controller work as an Xbox one, with or without the cable, and without Steam open.', friction: 'a controller that only works over cable if Steam is open.' },
        { name: 'usdx-autochart', url: gh('usdx-autochart'), desc: 'Generates singable UltraStar Deluxe karaoke charts from audio.', friction: 'charting every song by hand.' },
        { name: 'RAG_Presidentes', url: gh('RAG_Presidentes'), desc: 'AI answers that look things up in presidential data first (RAG).', friction: 'digging through pages for one fact.' },
        { name: 'TripTikBot', url: gh('TripTikBot'), desc: 'AI agent that finds travel experiences.', friction: 'planning a trip across twenty open tabs.' },
        { name: 'shop-base', url: gh('shop-base'), desc: 'Reusable storefront + CMS template. Astro, Neon, WhatsApp checkout.', friction: 'starting every shop from scratch.' },
        { name: 'ez-finance', url: gh('ez-finance-showcase'), desc: 'Personal finance with automatic expense capture: bank notices → Claude → inbox. Public anonymized copy; the live implementation is private.', friction: 'not knowing where your money went.' },
      ],
    },
    faq: {
      title: 'FAQ',
      items: [
        { q: 'What drives you?', a: 'The friction people stopped noticing. I like tracking it down to the root cause and swapping it for something simple that looks good and actually gets used.' },
        { q: 'Who is Alejololer?', a: 'Carlos Alejandro Alemán Osorio, a Software Engineer in Quito, Ecuador, working with Django, Next.js, Astro and LLMs.' },
        { q: 'Are you available for freelance work?', a: 'Yes. I build websites for small businesses, with SEO, GEO and AEO included.' },
        { q: "What's your stack?", a: 'TypeScript/React/Next.js, Python/Django, Astro, Prisma, PostgreSQL, Azure and Vercel, plus LLM work with the Claude Agent SDK and the OpenAI API (RAG, structured extraction).' },
        { q: 'Where are you based?', a: 'Quito, Ecuador. I work remotely with clients anywhere.' },
        { q: 'Why the username?', a: 'I needed one, this one showed up, and it never left. Like most good decisions.' },
      ],
    },
    contact: {
      title: 'Contact',
      ask: 'What are you putting up with?',
      cv: 'Download CV (PDF)',
      cvHref: '/cv.pdf',
      cvFile: 'Carlos_Aleman_CV.pdf',
      mailSubject: 'Hi Alejo',
    },
    footer: 'built in Quito_',
  },

  es: {
    meta: {
      title: 'Alejololer · Carlos Alejandro Alemán, ingeniero de software',
      description: 'Ingeniero de software en Quito, Ecuador. Que sea normal no quiere decir que tenga que seguir así: productos web con Django, Next.js, Astro y LLMs, y sitios para negocios locales con SEO, GEO y AEO.',
    },
    nav: {
      other: 'EN', otherHref: '/', otherLabel: 'Read in English', label: 'Secciones',
      prev: 'Sección anterior', next: 'Sección siguiente', list: 'Todas las secciones',
    },
    hero: { cmd: 'whoami', lines: ['Que sea normal', 'no quiere decir', 'que tenga', 'que seguir así.'], punch: 'seguir', scroll: 'scroll ↓ (vale la pena)' },
    about: {
      title: 'Encuentro las fricciones que la gente ya aprendió a ignorar y las convierto en soluciones simples.',
      sub: 'Convierto días en horas. Casi siempre con LLMs.',
      body: 'Soy Carlos Alejandro Alemán, aunque en internet me conocen como Alejololer. Me gusta llegar a la raíz de un problema, resolverlo sin sobreingeniería y que la solución se vea tan bien como funciona. Trabajo como ingeniero de software en Upstart 13, en una plataforma de IA hecha con el Claude Agent SDK; ahí me toca la autenticación, el modelo de datos y cómo está armado el frontend. También hice funciones con LLMs que leen documentos de clientes y sacan lo importante, así que un borrador que tomaba días ahora sale en horas. Aparte diseño sitios web para negocios locales que de verdad aparecen cuando alguien los busca, y ahí me toca traducir lo técnico a un idioma que cualquiera entienda. Me gradué de la Politécnica Nacional y tengo dos certificaciones: Azure AZ-104 y Claude Certified Developer.',
      term: [['nombre', 'Carlos Alejandro Alemán'], ['rol', 'Junior Software Engineer @ Upstart 13'], ['stack', 'TypeScript · React · Django · LLMs · Azure'], ['ubicación', 'Quito, Ecuador'], ['estado', "just chillin'"]],
    },
    ikigai: {
      title: 'Por qué hago esto.',
      sub: 'Lo cotidiano debería costar menos: entender tus gastos, tener una web propia, hallar un abogado a tiempo.',
      items: [['pasión', 'soluciones que se ven bien'], ['misión', 'ver lo que otros ya ignoran'], ['vocación', 'productos que la gente sí usa'], ['profesión', 'ingeniería con criterio']],
    },
    exp: {
      title: 'Experiencia',
      items: [
        { when: 'Oct 2025 — hoy', role: 'Junior Software Engineer', org: 'Upstart 13', hook: 'La autenticación, los datos y el frontend de una plataforma de IA hecha con el Claude Agent SDK pasan por mí.', details: [
          'Tengo a cargo partes centrales de la plataforma: autenticación y permisos, el modelo de datos y las APIs, y la arquitectura del frontend (TypeScript, React, Next.js, Prisma, PostgreSQL).',
          'En un equipo de 5 personas, llevo mis tickets del diseño a producción casi sin supervisión: propongo la solución técnica y reporto directo a los product owners.',
          'Ayudé a que el equipo empezara a diseñar la arquitectura antes de programar y a que cada parte del producto tuviera un responsable claro.',
          'Hice funciones con la API de OpenAI (Django, Next.js) que sacan datos estructurados de documentos de clientes. Lo que antes eran días de redacción pasó a ser cuestión de horas, y se probó con 2 clientes.',
          'Puse a funcionar de nuevo los entornos de desarrollo y pruebas en Azure, que tenían las variables de entorno desconectadas y ningún log, y QA y el equipo pudieron volver a trabajar.',
          'Al pasar a ingeniero, formé a la siguiente persona en la pasantía y le entregué las plataformas a mi cargo.',
        ] },
        { when: 'May 2025 — Oct 2025', role: 'Tech HR Intern', org: 'Upstart 13', hook: 'Construí y manejé el sitio interno de RR. HH.: un plugin propio para WordPress + Moodle con un solo login.', details: [
          'Hice y estuve a cargo del sitio interno de RR. HH., un plugin de WordPress y Moodle para el onboarding de quien entra a la empresa.',
          'Logré que la intranet y Moodle compartieran un solo login y el avance de cada persona.',
        ] },
        { when: '2025 — hoy', role: 'Desarrollador web freelance', org: 'Independiente', hook: 'Sitios para negocios locales, desde la primera llamada hasta el lanzamiento.', details: [
          'Construyo y publico sitios para pequeños negocios con Next.js y Astro en Vercel, trabajando directo con cada cliente.',
        ] },
        { when: 'Ago 2024 — Abr 2025', role: 'Desarrollador de software', org: 'Sagat Farm', hook: 'De guardia para un sistema que usan a diario 4+ florícolas. ~30% menos caídas, consultas 20–40% más rápidas.', details: [
          'Entregué más de 6 funciones web y móviles para un sistema que usan a diario al menos 4 florícolas grandes de Ecuador, y automaticé sus despliegues con GitHub Actions.',
          'Estuve de guardia para los incidentes en producción, como pasante y como desarrollador, y arreglaba cada falla desde la causa raíz. Bajé cerca de un 30% las caídas y las consultas clave quedaron entre 20 y 40% más rápidas.',
          'Entré como pasante (ago–oct 2024), me eligieron "Mejor pasante del ciclo" y pasé a desarrollador.',
        ] },
      ],
    },
    creds: {
      title: 'Credenciales',
      items: [
        { k: 'Ingeniería de Software', v: 'Escuela Politécnica Nacional · 2021–2026 · nota 28/30' },
        { k: 'Azure Administrator Associate (AZ-104)', v: 'Microsoft Certified · Oct 2026' },
        { k: 'Claude Certified Developer: Foundations', v: 'Anthropic · Oct 2026' },
      ],
    },
    // ponytail: portfolio tone on purpose — is-a.dev only accepts non-commercial sites, so this describes the work, it doesn't sell it
    service: {
      title: 'Sitios para negocios locales.',
      lead: 'Además de mi trabajo en Upstart 13, diseño y construyo sitios para negocios en Ecuador. Me enfoco en que carguen rápido y en que se encuentren: en Google y también en asistentes de IA como ChatGPT, Gemini o Perplexity.',
      includes: [
        ['Diseño a medida', 'Cada sitio parte de cero, sin plantillas genéricas.'],
        ['SEO local', 'Páginas por ciudad, Google Business y velocidad 95+.'],
        ['GEO', 'Datos estructurados y llms.txt para que los asistentes de IA citen el negocio.'],
        ['AEO', 'Preguntas frecuentes con schema y respuestas directas.'],
        ['Hosting', 'Publicados en Vercel: rápidos y con HTTPS.'],
      ],
      steps: ['Entender el negocio', 'Diseño y construcción', 'Lanzamiento + visibilidad'],
      proof: 'Resultado: Virtus apareció en Google para 106 búsquedas distintas en sus primeros dos meses (Search Console).',
    },
    shipped: {
      title: 'Sitios que he construido',
      sub: 'Hechos para durar. Diseñados para que te vean.',
      friction: 'fricción',
      open: '[ abrir ]',
      items: [
        { ...shipped.virtus, tag: 'Estudio jurídico · Salcedo', hook: 'Un sitio de abogados que responde preguntas antes de que el cliente llame.', result: 'Apareció en Google para 106 búsquedas distintas en sus primeros dos meses (Search Console).', friction: 'necesitar un abogado y no saber a quién llamar.', alt: 'Página de inicio de Virtus Estudio Jurídico' },
        { ...shipped.asia, tag: 'Importadora de vehículos · Ecuador · propuesta', hook: 'Vehículos que llegan lejos, y un sitio que les sigue el ritmo.', result: 'Catálogo, calculadora de ahorro eléctrico, test drives y cotizaciones.', friction: 'tener que ir al concesionario solo para comparar y cotizar.', alt: 'Página de inicio de Asia Motors Importadora' },
        { ...shipped.carino, tag: 'Detalles · Latacunga', hook: 'Fresas, chocolate y un pedido por WhatsApp en un toque.', result: 'Catálogo + carrito que envía el pedido a WhatsApp, con panel de administración.', friction: 'pedir un regalo entre diez mensajes de ida y vuelta.', alt: 'Página de inicio de Con Cariño' },
      ],
    },
    lab: {
      title: 'Proyectos personales',
      caseStudy: 'caso de estudio',
      items: [
        { name: 'ReaFilm', url: gh('ReaFilm'), page: '/es/reafilm/', img: reafilm, alt: 'Una calle de noche revelada con ReaFilm: las farolas brillan en rojo', desc: 'App de Android que revela tus fotos como si fueran de rollo: el resplandor de las luces, el grano y la copia en papel.', friction: 'filtros que solo imitan los colores de la película.' },
        { name: 'ProConCompat', page: '/es/proconcompat/', img: proconcompat, alt: 'La ventana de ProConCompat: conectado por cable, listo para jugar', desc: 'App de Windows que hace funcionar el Pro Controller, el mando grande de la Nintendo Switch, como uno de Xbox, con cable o sin cable, y sin abrir Steam.', friction: 'un mando que por cable solo funciona con Steam abierto.' },
        { name: 'usdx-autochart', url: gh('usdx-autochart'), desc: 'Genera canciones de karaoke UltraStar Deluxe a partir de audio.', friction: 'armar a mano la partitura de cada canción.' },
        { name: 'RAG_Presidentes', url: gh('RAG_Presidentes'), desc: 'Respuestas de IA que primero buscan en datos de presidentes (RAG).', friction: 'buscar un dato entre páginas y páginas.' },
        { name: 'TripTikBot', url: gh('TripTikBot'), desc: 'Agente de IA para encontrar experiencias de viaje.', friction: 'planear un viaje con veinte pestañas abiertas.' },
        { name: 'shop-base', url: gh('shop-base'), desc: 'Plantilla reutilizable de tienda + CMS. Astro, Neon, checkout por WhatsApp.', friction: 'empezar cada tienda desde cero.' },
        { name: 'ez-finance', url: gh('ez-finance-showcase'), desc: 'Finanzas personales con captura automática de gastos: avisos del banco → Claude → bandeja. Copia pública anonimizada; la implementación en uso es privada.', friction: 'no saber a dónde se fue tu plata.' },
      ],
    },
    faq: {
      title: 'Preguntas frecuentes',
      items: [
        { q: '¿Haces páginas web para negocios?', a: 'Sí, como freelance. Los construyo con SEO, GEO y AEO para que se encuentren en Google y en asistentes de IA.' },
        { q: '¿Cuánto tarda un sitio?', a: 'De días a semanas, según el nivel de detalle.' },
        { q: '¿Qué es GEO y AEO?', a: 'GEO es optimizar para que los asistentes de IA (ChatGPT, Gemini) mencionen tu negocio. AEO es estructurar tu contenido para dar respuestas directas a lo que pregunta la gente.' },
        { q: '¿Trabajas fuera de Quito?', a: 'Sí. Trabajo de forma remota con negocios de todo Ecuador.' },
        { q: '¿Qué te mueve?', a: 'Las fricciones que la gente ya aprendió a ignorar. Me gusta encontrarlas, llegar a la causa raíz y cambiarlas por algo simple, que se vea bien y que la gente sí use.' },
        { q: '¿Quién es Alejololer?', a: 'Carlos Alejandro Alemán Osorio, ingeniero de software en Quito, Ecuador, que trabaja con Django, Next.js, Astro y LLMs.' },
      ],
    },
    contact: {
      title: 'Contacto',
      ask: '¿Qué fricción ya dejaste de notar?',
      cv: 'Descargar CV (PDF)',
      cvHref: '/cv-es.pdf',
      cvFile: 'Carlos_Aleman_CV_ES.pdf',
      mailSubject: 'Hola Alejo',
    },
    footer: 'hecho en Quito_',
  },
} as const;

export type Copy = (typeof t)[Lang];
