import { Router } from 'express'
import { obtPdf } from '../controladores/reporteControlador.js'
import { verificaToken, permiso } from '../middlewares/verificaToken.js'

const rutas = Router()

rutas.get('/pdf', verificaToken, permiso(['admin']), obtPdf)

export default rutas
