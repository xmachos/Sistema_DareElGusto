import { Router } from 'express'
import { check } from 'express-validator'
import { obtProductos, insertProductos, actualizarProductos, eliminarProductos } from '../controladores/productoControlador.js'
import { verificaToken, permiso } from '../middlewares/verificaToken.js'

const rutas = Router()

const validaciones = [
    check('nombre', 'El nombre no puede ir vacío').trim().notEmpty(),
    check('categoria', 'La categoría debe ser diario o especial').isIn(['diario', 'especial']),
    check('precio', 'El precio debe ser un número mayor a 0').isFloat({ gt: 0 }),
    check('imagen', 'La imagen es muy grande').optional({ values: 'falsy' }).isLength({ max: 400000 })
]

rutas.get('/', obtProductos)
rutas.post('/', verificaToken, permiso(['admin']), validaciones, insertProductos)
rutas.put('/:id', verificaToken, permiso(['admin']), validaciones, actualizarProductos)
rutas.delete('/:id', verificaToken, permiso(['admin']), eliminarProductos)

export default rutas
