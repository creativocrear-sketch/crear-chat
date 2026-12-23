import { Bot, CalendarDays, CheckCheck, Clock, Gauge, Hand, ImageIcon, KeyRound, Plug, Sparkles, Tags, UserCheck, Users } from "lucide-react";
import type { ModulePageData } from "./types";

export const inteligenciaArtificial: ModulePageData = {
  path: "/modulos/inteligencia-artificial",
  name: "Inteligencia artificial",
  seo: {
    title: "Agentes de IA para WhatsApp y atención al cliente | crear.chat",
    description:
      "Agentes de IA que atienden 24/7 por WhatsApp y un asistente que sugiere respuestas a tu equipo. Incluidos en todos los planes de crear.chat.",
  },
  eyebrow: "Módulo · Inteligencia y automatización",
  h1: "Inteligencia artificial para atender a tus clientes por WhatsApp",
  intro: [
    "crear.chat incluye dos herramientas de inteligencia artificial en todos sus planes: el Agente de IA, que atiende a tus clientes de forma automática a cualquier hora, y el Asistente de IA, que le sugiere respuestas a tu equipo mientras conversa.",
    "Y si tu empresa ya trabaja con un proveedor de IA, con IA Propia el Agente de IA puede responder con tu propia cuenta de OpenAI, Azure, Gemini, Anthropic u otro proveedor compatible, usando el modelo que elijas.",
  ],
  availability: [
    { label: "Agentes de IA", values: [true, true, true, true] },
    { label: "Asistente de IA", values: [true, true, true, true] },
    { label: "IA Propia (tu proveedor de IA)", values: [true, true, true, true] },
    { label: "Respuestas de IA", values: ["500 al mes", "3.000 al mes", "15.000 al mes", "Ilimitadas"] },
  ],
  problem: {
    title: "Tus clientes escriben a toda hora; tu equipo no puede estar siempre",
    paragraphs: [
      "Las consultas llegan de noche, en fines de semana y en las horas de más trabajo. Si nadie responde, el cliente busca a otro proveedor. Y durante el día, los asesores gastan buena parte del tiempo escribiendo las mismas explicaciones.",
      "La inteligencia artificial ayuda en los dos frentes: responde cuando tu equipo no está y le ahorra tiempo cuando sí está.",
    ],
    pains: [
      "Consultas sin respuesta fuera del horario de oficina",
      "Clientes que se van porque nadie les contestó a tiempo",
      "Asesores que redactan las mismas respuestas todo el día",
      "Calidad de respuesta distinta según quién atienda",
    ],
  },
  howItWorks: {
    title: "Dos formas de usar la IA en tu atención",
    intro:
      "El Agente de IA conversa directamente con el cliente. El Asistente de IA trabaja al lado de tu asesor, que decide qué enviar.",
    steps: [
      { title: "El cliente escribe", description: "Por WhatsApp, Instagram o Messenger, a cualquier hora." },
      { title: "El Agente de IA responde", description: "Atiende las consultas de forma automática, incluso fuera del horario laboral." },
      { title: "Agenda si hace falta", description: "Si tienes la Agenda activa, el agente puede ofrecer horarios libres y registrar la cita." },
      { title: "Tu equipo continúa", description: "Cuando un asesor atiende, el Asistente de IA le sugiere respuestas en tiempo real." },
    ],
  },
  features: [
    {
      icon: Bot,
      title: "Agente de IA",
      description: "Inteligencia artificial que atiende conversaciones 24/7 sin necesidad de un asesor conectado.",
      badge: "Todos los planes",
    },
    {
      icon: Sparkles,
      title: "Asistente de IA",
      description: "Sugerencias de respuesta en tiempo real para que tu asesor las revise, ajuste y envíe.",
      badge: "Todos los planes",
    },
    {
      icon: CalendarDays,
      title: "Citas agendadas por la IA",
      description:
        "Con la Agenda activa, el agente consulta tu disponibilidad, toma nombre y teléfono del cliente y registra la cita como pendiente.",
    },
    {
      icon: Clock,
      title: "Atención fuera de horario",
      description: "Tus clientes reciben respuesta en la noche, los fines de semana y los festivos.",
    },
    {
      icon: Users,
      title: "IA y personas en el mismo canal",
      description: "La IA y tus agentes humanos trabajan sobre las mismas conversaciones y el mismo historial del cliente.",
    },
    {
      icon: Hand,
      title: "Paso a una persona",
      description:
        "Si el cliente pide hablar con una persona o la IA no puede resolver la consulta, le envía tu mensaje de transferencia, se pausa en esa conversación y avisa a tu equipo con una notificación.",
    },
    {
      icon: ImageIcon,
      title: "Entiende las fotos del cliente",
      description:
        "Cuando el cliente envía una imagen, la IA la analiza para responder. Y si pregunta por un producto, puede responder con las fotos de tu catálogo.",
    },
    {
      icon: CheckCheck,
      title: "Cierre automático",
      description:
        "La IA cierra la conversación cuando el cliente se despide y su consulta quedó resuelta, con un mensaje de despedida opcional.",
    },
    {
      icon: Tags,
      title: "Etiquetado automático",
      description:
        "Después de cada mensaje, la IA asigna las etiquetas de tu empresa que correspondan, por ejemplo «Consulta de precio» o «Reclamo», para que tu equipo encuentre y filtre las conversaciones.",
    },
    {
      icon: Plug,
      title: "Conexión con tus sistemas",
      description:
        "Con las acciones HTTP, el agente puede consultar o enviar información a otros sistemas durante la conversación, por ejemplo para generar un enlace de pago.",
    },
    {
      icon: UserCheck,
      title: "Continuidad con tu asesor",
      description:
        "Si un cliente vuelve a escribir en los 7 días siguientes a que lo atendió una persona de tu equipo, la conversación regresa a ese asesor y la IA solo le avisa al cliente que pronto le responderá.",
    },
    {
      icon: KeyRound,
      title: "IA Propia",
      description:
        "Conecta tu cuenta de OpenAI, Azure, Gemini, Anthropic, Groq o un modelo en tu propio servidor, y elige el modelo con el que responde tu agente. Tu API Key se guarda encriptada.",
      badge: "Todos los planes",
    },
    {
      icon: Gauge,
      title: "Respuestas de IA según tu plan",
      description:
        "500 respuestas al mes en Inicio, 3.000 en Crecimiento, 15.000 en PRO e ilimitadas en Elite. En Mi Consumo ves cuántas llevas, y recibes avisos al 80 % y al 100 %.",
    },
  ],
  benefits: [
    "Tus clientes reciben respuesta a cualquier hora",
    "Menos consultas perdidas por falta de atención",
    "Tu equipo dedica su tiempo a los casos que necesitan una persona",
    "Respuestas más rápidas y mejor redactadas con el asistente",
    "Citas registradas mientras tu equipo descansa",
    "IA incluida en todos los planes, sin contratar otra herramienta",
    "Libertad para usar tu propio proveedor y modelo de IA, con tu cuenta y tu contrato",
  ],
  examples: [
    {
      sector: "Consultorio o centro de estética",
      title: "Citas agendadas de noche",
      description:
        "Un paciente escribe a las 10 p. m. El Agente de IA le muestra los horarios libres de la semana, toma sus datos y deja la cita pendiente para que la recepción la confirme en la mañana.",
    },
    {
      sector: "Hotel",
      title: "Preguntas frecuentes de huéspedes",
      description:
        "Horarios de check-in, servicios, parqueadero o cómo llegar: el agente responde a cualquier hora y la recepción se concentra en las solicitudes especiales.",
    },
    {
      sector: "Comercio",
      title: "Asesores que responden más rápido",
      description:
        "En temporada alta, el Asistente de IA sugiere respuestas a los vendedores, que las revisan y envían en segundos.",
    },
  ],
  integration: {
    title: "Cómo se relacionan la IA, los chatbots y tus asesores",
    paragraphs: [
      "Los flujos de chatbot siguen reglas que tú defines, por ejemplo responder cuando el cliente escribe una palabra clave. El Agente de IA conversa de forma más natural. Y tus agentes humanos atienden lo que requiere criterio o una venta personalizada. Los tres trabajan sobre el mismo canal de WhatsApp Business API y el mismo historial del cliente.",
      "El Agente de IA también se apoya en otros módulos, como la Agenda, para registrar citas sin intervención de tu equipo.",
    ],
  },
  consulting: {
    title: "Te ayudamos a que la IA responda como tu empresa",
    paragraphs: [
      "Un agente de IA da mejores resultados cuando está bien configurado. En la consultoría definimos contigo qué debe atender la IA, qué casos deben pasar a una persona y cómo combinarla con flujos de chatbot.",
      "Luego capacitamos a tu equipo para usar el Asistente de IA y revisar cómo está funcionando la atención automática.",
    ],
  },
  faqs: [
    {
      question: "¿crear.chat tiene inteligencia artificial?",
      answer:
        "Sí. Todos los planes incluyen el Agente de IA, que atiende conversaciones de forma automática, y el Asistente de IA, que sugiere respuestas a los asesores en tiempo real.",
    },
    {
      question: "¿Qué diferencia hay entre el Agente de IA y el Asistente de IA?",
      answer:
        "El Agente de IA conversa directamente con el cliente y puede atender 24/7. El Asistente de IA no le escribe al cliente: le sugiere respuestas al asesor, que decide si las envía o las ajusta.",
    },
    {
      question: "¿La IA puede atender por WhatsApp a cualquier hora?",
      answer: "Sí. El Agente de IA está pensado para atender 24/7, incluso cuando tu equipo no está conectado.",
    },
    {
      question: "¿Cuántas respuestas de IA incluye cada plan?",
      answer: "500 al mes en Inicio, 3.000 en Crecimiento, 15.000 en PRO e ilimitadas en Elite.",
    },
    {
      question: "¿El Agente de IA puede agendar citas?",
      answer:
        "Sí. Si tienes la Agenda configurada, el agente consulta los horarios libres, le pide al cliente su nombre y teléfono, y registra la cita en estado pendiente. Solo ofrece los horarios que hayas definido en tu disponibilidad.",
    },
    {
      question: "¿Puedo usar mi propia cuenta de OpenAI u otro proveedor de IA?",
      answer:
        "Sí. Con IA Propia conectas la API de tu proveedor (OpenAI, Azure OpenAI, Google Gemini, Anthropic, Groq, OpenRouter o un modelo en tu propio servidor, siempre que sea compatible con el formato de OpenAI) y eliges el modelo. El Agente de IA responde a tus clientes con tu cuenta y conserva tus instrucciones, tu base de conocimiento y tus productos. Se activa o se apaga en cada agente cuando quieras.",
    },
    {
      question: "¿Qué gano usando IA Propia?",
      answer:
        "Eliges el modelo que mejor se ajusta a tu negocio, las conversaciones se procesan bajo el contrato que tú tienes con tu proveedor, y ves y controlas el gasto en IA desde tu propia cuenta. Las respuestas del agente siguen contando en el límite mensual de respuestas de IA de tu plan.",
    },
    {
      question: "¿Qué pasa si un cliente que ya atendió un asesor vuelve a escribir?",
      answer:
        "Si la última respuesta se la dio una persona de tu equipo en los últimos 7 días, la conversación nueva se le asigna directamente a ella y recibe una notificación. La IA no responde el tema; solo le avisa al cliente que su asesor le contestará en breve.",
    },
    {
      question: "¿Qué hace la IA cuando el cliente pide hablar con una persona?",
      answer:
        "Si activas la transferencia, la IA le envía al cliente tu mensaje de transferencia, deja de responder en esa conversación y la deja pendiente con la etiqueta «Requiere humano». Tu equipo recibe una notificación con sonido. Cuando la conversación se marca como resuelta, la IA vuelve a atender el siguiente mensaje.",
    },
    {
      question: "¿Qué pasa cuando se acaban las respuestas de IA del mes?",
      answer:
        "Antes de llegar al límite recibes avisos en la plataforma al 80 % y al 90 %, y un mensaje de WhatsApp al 80 %. Si se agotan, la IA deja de responder hasta el mes siguiente, pero los mensajes siguen llegando y tu equipo puede atender sin restricciones. Si amplías tu plan, la IA se reactiva de inmediato.",
    },
    {
      question: "¿Cuenta como una respuesta de IA si el agente envía fotos?",
      answer:
        "Cada respuesta del agente cuenta como una sola, aunque sea larga, incluya fotos del catálogo o analice una imagen que envió el cliente. Las respuestas de tu equipo, los mensajes de los flujos, las campañas y las plantillas no consumen respuestas de IA.",
    },
    {
      question: "¿La IA reemplaza a mi equipo?",
      answer:
        "No es la idea. La IA atiende lo frecuente y ayuda a responder más rápido, mientras tus agentes humanos se concentran en los casos que requieren una persona.",
    },
    {
      question: "¿Qué diferencia hay entre un chatbot y un agente de IA?",
      answer:
        "Un flujo de chatbot sigue reglas fijas, como responder ante una palabra clave. Un agente de IA entiende la consulta y responde de forma conversacional. En crear.chat puedes usar ambos.",
    },
  ],
  cta: {
    title: "Pon la inteligencia artificial a trabajar en tu atención",
    text: "Te mostramos cómo atendería el Agente de IA a tus clientes y cómo ayudaría el Asistente a tu equipo.",
  },
  related: [
    { label: "Automatización y chatbots", href: "/modulos/automatizacion-chatbot" },
    { label: "CRM y agenda de citas", href: "/modulos/crm" },
    { label: "WhatsApp Business API", href: "/modulos/whatsapp-business-api" },
    { label: "Blog: beneficios de WhatsApp Business API con IA", href: "/blog/beneficios-whatsapp-business-api-ia" },
  ],
};
