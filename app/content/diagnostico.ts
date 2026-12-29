// Textos de /diagnostico (sitio de proyectos): preguntas, áreas y consejos.
// Las reglas de puntaje y las cuentas están en app/utils/diagnostico.ts.
// REGLA: cero tecnologías ni jerga técnica. `pnpm check:sin-tecnologia` también revisa este archivo.

export type AreaId = 'visibilidad' | 'ventas' | 'tiempo' | 'control'
export type PasoId = 'giro' | 'canales' | 'mensajes' | 'horas' | 'distancia' | 'venta' | 'conversion'

export interface Opcion {
  id: string
  label: string
}

interface PreguntaBase {
  titulo: string
  ayuda?: string
}

export const giros: Opcion[] = [
  { id: 'comida', label: 'Comida o bebida' },
  { id: 'tienda', label: 'Tienda o venta de productos' },
  { id: 'belleza', label: 'Belleza o cuidado personal' },
  { id: 'salud', label: 'Salud o consultorio' },
  { id: 'servicios', label: 'Servicios u oficios' },
  { id: 'otro', label: 'Otro' }
]

export const canales: Opcion[] = [
  { id: 'recomendacion', label: 'Por recomendación' },
  { id: 'local', label: 'Pasan por mi local' },
  { id: 'redes', label: 'En redes sociales' },
  { id: 'google', label: 'Me buscan en Google o en el mapa' },
  { id: 'pagina', label: 'En mi propia página' }
]

export const distancias: Opcion[] = [
  { id: 'si', label: 'Sí, cuando quiera' },
  { id: 'medias', label: 'A medias: tengo que llamar o preguntar' },
  { id: 'no', label: 'No, tengo que estar ahí' }
]

export const preguntas: Record<PasoId, PreguntaBase> = {
  giro: { titulo: '¿A qué se dedica tu negocio?' },
  canales: { titulo: '¿Cómo te encuentran tus clientes?', ayuda: 'Elige todas las que apliquen.' },
  mensajes: {
    titulo: '¿Cuántos mensajes o cotizaciones se quedan sin seguimiento por semana?',
    ayuda: 'Los que nadie contestó o a los que ya no les volviste a escribir. Un aproximado está bien.'
  },
  horas: {
    titulo: '¿Cuántas horas por semana se van en tareas repetidas?',
    ayuda: 'Hacer cuentas, pasar pedidos a la libreta, contestar siempre lo mismo. Suma las tuyas y las de tu equipo.'
  },
  distancia: {
    titulo: '¿Puedes ver cómo va tu negocio sin estar ahí?',
    ayuda: 'Por ejemplo, cuánto se vendió hoy o qué pedidos faltan.'
  },
  venta: {
    titulo: '¿De cuánto es una venta promedio?',
    ayuda: 'Es opcional. Solo sirve para calcular cuánto dinero se te puede estar yendo.'
  },
  conversion: {
    titulo: 'De cada 10 personas que te preguntan, ¿cuántas te compran?',
    ayuda: 'Con esto hago la cuenta con tus datos, sin suponer nada.'
  }
}

export const areas: Record<AreaId, { nombre: string; titulo: string; porque: string }> = {
  visibilidad: {
    nombre: 'Que te encuentren',
    titulo: 'Que más clientes te encuentren',
    porque: 'Hay personas que buscan lo que vendes y todavía no llegan a ti.'
  },
  ventas: {
    nombre: 'Ventas perdidas',
    titulo: 'Las ventas que se quedan en el camino',
    porque: 'Hay gente que ya te escribió con interés y se quedó sin respuesta. Son los clientes más fáciles de recuperar.'
  },
  tiempo: {
    nombre: 'Tu tiempo',
    titulo: 'El tiempo que se va en lo mismo de siempre',
    porque: 'Las tareas repetidas te quitan horas que podrías usar para atender, vender o descansar.'
  },
  control: {
    nombre: 'Control',
    titulo: 'Saber cómo va tu negocio',
    porque: 'Hoy te falta información a la mano, y sin ella es difícil saber qué arreglar primero.'
  }
}

export const consejos: Record<AreaId | 'visibilidadConGoogle', string> = {
  visibilidad: 'Crea o completa tu ficha gratuita de negocio en Google: horario, teléfono, ubicación y fotos recientes. Así apareces en el mapa cuando alguien busca cerca.',
  visibilidadConGoogle: 'Pídeles una reseña en Google a tus próximos clientes contentos y revisa que tu horario, teléfono y fotos estén al día.',
  ventas: 'Marca cada chat pendiente con una etiqueta (WhatsApp Business las trae gratis) y aparta una hora fija al día para responderlos todos.',
  tiempo: 'Durante una semana, anota cada tarea que repites y cuánto tardas. Empieza por la que más veces aparezca: casi siempre se puede simplificar.',
  control: 'Pide que al cierre de cada día te manden tres datos: cuánto se vendió, qué pedidos quedaron pendientes y qué hace falta comprar.'
}

// Puntos → palabra que ve la persona
export const niveles = ['Bien', 'Por mejorar', 'Atención', 'Urgente'] as const
