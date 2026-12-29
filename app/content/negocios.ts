// Textos del sitio para negocios (negocios.joangarfias.me).
// REGLA: cero tecnologías ni jerga técnica. Parte de estos textos solo aparece al interactuar,
// por eso `pnpm check:sin-tecnologia` revisa también este archivo (no solo el HTML generado).

export type CasoId = 'clientes' | 'ventas' | 'tiempo' | 'control'

export interface Caso {
  id: CasoId
  label: string
  letrero: string
  titulo: string
  texto: string
  filas: { a: string, b: string }[]
}

// Las cuatro opciones del hero (cortina). Las filas son un ejemplo ilustrativo, no datos de un cliente.
export const casos: Caso[] = [
  {
    id: 'clientes',
    label: 'Que me encuentren',
    letrero: 'Te buscan y apareces',
    titulo: 'Una página que contesta por ti',
    texto: 'Tu menú o servicios, tu ubicación y un botón para escribirte, aunque ya hayas cerrado.',
    filas: [{ a: 'Qué ofreces', b: 'Con fotos y precios' }, { a: 'Cómo llegar', b: 'Abre el mapa' }, { a: '¿Tienen lugar hoy?', b: 'Te escriben directo' }]
  },
  {
    id: 'ventas',
    label: 'Que no se me vayan ventas',
    letrero: 'Ningún pedido se queda sin respuesta',
    titulo: 'Todos tus pedidos en una sola lista',
    texto: 'Tus clientes piden o reservan solos. Tú ves quién pidió, quién pagó y a quién falta contestar.',
    filas: [{ a: 'Ana, 2 pasteles', b: 'Pagado' }, { a: 'Mesa para 6, sábado', b: 'Confirmada' }, { a: 'Cotización de Luis', b: 'Recordar hoy' }]
  },
  {
    id: 'tiempo',
    label: 'Ahorrar tiempo',
    letrero: 'Lo repetido se hace solo',
    titulo: 'Deja de escribir lo mismo cada día',
    texto: 'Las cotizaciones, los recordatorios y los reportes salen sin que nadie los copie a mano.',
    filas: [{ a: 'Cotización', b: 'Enviada' }, { a: 'Recordatorio de cita', b: 'Enviado' }, { a: 'Reporte de la semana', b: 'Listo' }]
  },
  {
    id: 'control',
    label: 'Saber cómo voy',
    letrero: 'Tu negocio a la vista, estés donde estés',
    titulo: 'Tus números sin abrir la libreta',
    texto: 'Cuánto vendiste, qué se mueve y qué falta, desde tu celular.',
    filas: [{ a: 'Ventas de hoy', b: '$8,460' }, { a: 'Por cobrar', b: '$1,200' }]
  }
]

export const letreroInicial = 'Tu negocio, sin libretas ni pedidos perdidos'

// Enlaces viejos ?servicio=<id> (app/content/servicios.ts) → opción del hero
export const casoDeServicio: Record<string, CasoId> = {
  presencia: 'clientes',
  pedidos: 'ventas',
  tareas: 'tiempo',
  numeros: 'control'
}

// "Sectores donde he trabajado": giros en los que Joan ha ayudado a resolver problemas
// (prácticas, servicios o proyectos propios). Sin clientes ni cifras: solo el giro.
export type Escena = 'eventos' | 'reposteria' | 'hoteleria' | 'automotriz' | 'construccion' | 'transporte' | 'salud'

export const sectores: { nombre: string, escena: Escena }[] = [
  { nombre: 'Organización de eventos', escena: 'eventos' },
  { nombre: 'Repostería', escena: 'reposteria' },
  { nombre: 'Hotelería', escena: 'hoteleria' },
  { nombre: 'Automotriz', escena: 'automotriz' },
  { nombre: 'Construcción', escena: 'construccion' },
  { nombre: 'Transporte', escena: 'transporte' },
  { nombre: 'Salud', escena: 'salud' }
]

export const pasos = [
  { titulo: 'Platicamos', texto: 'Me cuentas cómo trabajas hoy. Yo escucho y pregunto.' },
  { titulo: 'Te mando la propuesta', texto: 'Una página: qué haré, cuánto cuesta y cuándo queda.' },
  { titulo: 'Construyo', texto: 'Ves los avances y me dices qué ajustar.' },
  { titulo: 'Lo estrenas', texto: 'Lo ponemos a funcionar y te enseño a usarlo.' },
  { titulo: 'Sigo cerca', texto: 'Resuelvo dudas y hago ajustes cuando los necesites.' }
]

export const preguntas = [
  { p: '¿Cuánto cuesta?', r: 'Depende del tamaño del problema. Después de platicar te mando un precio cerrado por escrito, y tú decides si empezamos.' },
  { p: '¿Cuánto tarda?', r: 'La fecha de entrega va en la propuesta. Empiezo por lo más chico que ya te sirva, para que lo uses pronto.' },
  { p: '¿Necesito saber de tecnología?', r: 'No. Me explicas tu negocio con tus palabras y yo te enseño a usar lo que construya.' },
  { p: '¿Qué pasa después de la entrega?', r: 'Sigo disponible para dudas y ajustes. Lo que incluye ese acompañamiento queda escrito en la propuesta.' },
  { p: '¿Trabajas solo con negocios de Oaxaca?', r: 'No. Si estás en el Istmo puedo visitarte, y si estás en otro lugar trabajamos a distancia.' }
]

// Contacto: frases para empezar el mensaje con un toque
export const arranques = [
  { label: 'Se me pierden pedidos', texto: 'Los pedidos me llegan por mensaje y se me pierden.' },
  { label: 'No me encuentran', texto: 'Me cuesta que los clientes encuentren mi negocio.' },
  { label: 'Repito lo mismo a diario', texto: 'Paso mucho tiempo repitiendo las mismas tareas.' },
  { label: 'No sé cómo voy', texto: 'No sé cuánto vendo ni qué me falta sin revisar todo a mano.' }
]

// "¿Cuánto te cuesta dejarlo así?": consejo según los números (mismas reglas que la referencia)
export const consejos = {
  ventas: { titulo: 'Empieza por no perder ventas', texto: 'Prueba esto hoy: anota en una sola lista a cada persona que te pregunte y contéstale antes de cerrar.' },
  tiempo: { titulo: 'Empieza por ahorrar tiempo', texto: 'Prueba esto hoy: guarda como plantilla el mensaje o la cotización que más repites.' },
  encuentran: { titulo: 'Empieza por que te encuentren', texto: 'Prueba esto hoy: busca tu negocio en el mapa del celular y revisa que el horario y el teléfono estén bien.' },
  numeros: { titulo: 'Empieza por ver tus números', texto: 'Prueba esto hoy: anota la venta total de cada día durante una semana y compárala.' },
  bien: { titulo: 'Vas bien', texto: 'Con estos números no veo algo urgente. Si algo más te preocupa, cuéntamelo.' }
}

// Semanas que cuenta la "Nota del mes"
export const SEMANAS = 4

export const pesos = (n: number) => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
