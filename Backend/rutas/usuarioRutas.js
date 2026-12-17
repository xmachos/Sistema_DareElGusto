import { Router } from 'express'
import { check } from 'express-validator'
import { obtUsuarios, insertUsuarios, actualizarUsuarios, eliminarUsuarios } from '../controladores/usuarioControlador.js'
import { verificaToken, permiso } from '../middlewares/verificaToken.js'

const rutas = Router()

rutas.use(verificaToken, permiso(['admin']))

rutas.get('/', obtUsuarios)

rutas.post('/', [
    check('nombre', 'El nombre no puede ir vacío').trim().notEmpty(),
    check('correo', 'El correo no es válido').trim().isEmail(),
    check('rol', 'El rol debe ser admin o usuario').isIn(['admin', 'usuario']),
    check('password', 'La contraseña debe tener mínimo 8 caracteres').isLength({ min: 8 })
], insertUsuarios)

rutas.put('/:id', [
    check('nombre', 'El nombre no puede ir vacío').trim().notEmpty(),
    check('correo', 'El correo no es válido').trim().isEmail(),
    check('rol', 'El rol debe ser admin o usuario').isIn(['admin', 'usuario'])
], actualizarUsuarios)

rutas.delete('/:id', eliminarUsuarios)

export default rutas
