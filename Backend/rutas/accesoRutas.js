import { Router } from 'express'
import { obtAccesos } from '../controladores/accesoControlador.js'
import { verificaToken, permiso } from '../middlewares/verificaToken.js'

const rutas = Router()

rutas.get('/', verificaToken, permiso(['admin']), obtAccesos)

export default rutas
