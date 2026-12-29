// Reglas de /diagnostico: puntaje, cuentas y mensaje de WhatsApp. Sin IA y sin enviar nada:
// son funciones puras que corren en el navegador. Los textos están en app/content/diagnostico.ts.
import { areas, canales, consejos, distancias, giros, type AreaId, type Opcion, type PasoId } from '../content/diagnostico'

// undefined = sin contestar · null = "No lo sé" o pregunta opcional saltada
export interface Respuestas {
  giro?: string
  canales?: string[] | null
  mensajes?: number | null
  horas?: number | null
  distancia?: string
  venta?: number | null
  conversion?: number | null
}

// 4 semanas por mes: se queda un poco corto a propósito y la cuenta se entiende de un vistazo
export const SEMANAS_POR_MES = 4

// En empate gana la primera: de poco sirve atraer más gente si hoy no alcanzas a responder
const PRIORIDAD: AreaId[] = ['ventas', 'tiempo', 'control', 'visibilidad']

// Puntos según desde qué valor empieza cada nivel: [1, 3, 7] → 1–2: 1 punto, 3–6: 2, 7 o más: 3
const porCortes = (valor: number, cortes: number[]) => cortes.filter(c => valor >= c).length

// La pregunta 7 solo tiene sentido si hay mensajes pendientes y un valor de venta
export const pideConversion = (r: Respuestas) => !!r.mensajes && !!r.venta

export const pasosDe = (r: Respuestas): PasoId[] => [
  'giro', 'canales', 'mensajes', 'horas', 'distancia', 'venta',
  ...(pideConversion(r) ? ['conversion' as const] : [])
]

const puntosVisibilidad = (lista: string[]) => {
  const propios = ['google', 'pagina'].filter(c => lista.includes(c)).length
  if (propios) return 2 - propios
  return lista.includes('redes') ? 2 : 3
}

// 0 (bien) a 3 (urgente). null = "No lo sé": no puntúa en su área y suma 1 a Control
export const puntuar = (r: Respuestas): Record<AreaId, number | null> => {
  const sinDato = [r.canales, r.mensajes, r.horas].filter(v => v == null).length
  const base = { si: 0, medias: 1, no: 2 }[r.distancia ?? 'si'] ?? 0
  return {
    visibilidad: r.canales == null ? null : puntosVisibilidad(r.canales),
    ventas: r.mensajes == null ? null : porCortes(r.mensajes, [1, 3, 7]),
    tiempo: r.horas == null ? null : porCortes(r.horas, [2, 5, 10]),
    control: Math.min(3, base + sinDato)
  }
}

// null = todo en 0: no hay un problema que señalar
export const areaPrincipal = (puntos: Record<AreaId, number | null>): AreaId | null => {
  const max = Math.max(...PRIORIDAD.map(a => puntos[a] ?? 0))
  return max === 0 ? null : PRIORIDAD.find(a => puntos[a] === max)!
}

// Solo con los cuatro datos de la persona; si falta uno no hay cifra
export const costoMensual = (r: Respuestas) => {
  if (!r.mensajes || !r.venta || !r.conversion) return null
  const mensajes = r.mensajes * SEMANAS_POR_MES
  const ventas = (mensajes * r.conversion) / 10
  return { mensajes, ventas, total: Math.round(ventas * r.venta) }
}

export const consejoDe = (area: AreaId, r: Respuestas) =>
  area === 'visibilidad' && r.canales?.includes('google') ? consejos.visibilidadConGoogle : consejos[area]

const miles = new Intl.NumberFormat('es-MX', { maximumFractionDigits: 1 })
export const numero = (n: number) => miles.format(n)
export const pesos = (n: number) => `$${miles.format(n)}`
export const contar = (n: number, uno: string, varios: string) => `${numero(n)} ${n === 1 ? uno : varios}`

// "1,500", "$1500" o "99.90" → entero; null si no hay ningún número
export const leerNumero = (texto: string) => {
  const digitos = texto.trim().replace(/\.\d{1,2}$/, '').replace(/\D/g, '')
  return digitos ? Number(digitos) : null
}

const etiqueta = (lista: Opcion[], id?: string) => lista.find(o => o.id === id)?.label ?? ''

const minuscula = (t: string) => t.charAt(0).toLowerCase() + t.slice(1)

export const mensajeWhatsApp = (r: Respuestas) => {
  const principal = areaPrincipal(puntuar(r))
  const costo = costoMensual(r)
  const lineas = [
    '¡Hola, Joan! Hice el diagnóstico de tu sitio y este es mi resumen:',
    '',
    `• Mi negocio: ${etiqueta(giros, r.giro)}`,
    `• Cómo me encuentran: ${r.canales?.map(c => minuscula(etiqueta(canales, c))).join(', ') || 'No lo sé'}`,
    `• Mensajes sin seguimiento: ${r.mensajes == null ? 'No lo sé' : `${numero(r.mensajes)} por semana`}`,
    `• Tareas repetidas: ${r.horas == null ? 'No lo sé' : `${contar(r.horas, 'hora', 'horas')} por semana`}`,
    `• Ver mi negocio a distancia: ${etiqueta(distancias, r.distancia)}`
  ]
  if (r.venta) lineas.push(`• Venta promedio: ${pesos(r.venta)}`)
  if (pideConversion(r) && r.conversion) lineas.push(`• Me compran: ${r.conversion} de cada 10 que preguntan`)
  lineas.push('', `Área principal: ${principal ? areas[principal].nombre : 'todo se ve bien'}`)
  if (costo) lineas.push(`Costo estimado: unos ${pesos(costo.total)} al mes`)
  lineas.push('', '¿Lo platicamos?')
  return lineas.join('\n')
}
