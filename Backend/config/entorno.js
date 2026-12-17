import 'dotenv/config'

export const JWT_SECRET = process.env.JWT_SECRET || 'secreto_de_desarrollo'
export const MAX_INTENTOS = 3
export const MINUTOS_BLOQUEO = Number(process.env.MINUTOS_BLOQUEO || 5)
export const MINUTOS_CODIGO = 15
export const MOSTRAR_CODIGO = process.env.MOSTRAR_CODIGO_EN_PANTALLA === 'true'
