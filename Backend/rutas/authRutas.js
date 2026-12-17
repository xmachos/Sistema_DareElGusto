import { Router } from 'express'
import { check } from 'express-validator'
import { obtCaptcha, registro, login, logout, recuperar, restablecer } from '../controladores/authControlador.js'
import { verificaToken } from '../middlewares/verificaToken.js'

const rutas = Router()

rutas.get('/captcha', obtCaptcha)

rutas.post('/registro', [
    check('nombre', 'El nombre no puede ir vacío').trim().notEmpty(),
    check('correo', 'El correo no es válido').trim().isEmail(),
    check('password', 'La contraseña debe tener mínimo 8 caracteres').isLength({ min: 8 })
], registro)

rutas.post('/login', [
    check('correo', 'El correo no es válido').trim().isEmail(),
    check('password', 'La contraseña no puede ir vacía').notEmpty(),
    check('captchaTexto', 'Escribe el captcha').trim().notEmpty()
], login)

rutas.post('/logout', verificaToken, logout)

rutas.post('/recuperar', [
    check('correo', 'El correo no es válido').trim().isEmail()
], recuperar)

rutas.post('/restablecer', [
    check('correo', 'El correo no es válido').trim().isEmail(),
    check('codigo', 'El código debe tener 6 números').trim().isLength({ min: 6, max: 6 }),
    check('password', 'La contraseña debe tener mínimo 8 caracteres').isLength({ min: 8 })
], restablecer)

export default rutas
