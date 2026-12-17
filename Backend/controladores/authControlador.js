import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'
import { obtPorCorreo, inserta, cambiaPassword, guardaIntentos, guardaCodigo } from '../modelos/usuarioModelo.js'
import { crearCaptcha, verificarCaptcha } from '../utilidades/captcha.js'
import { nivelPassword } from '../utilidades/password.js'
import { enviarCorreo } from '../utilidades/correo.js'
import { registrarAcceso } from '../utilidades/acceso.js'
import { hayErrores } from '../utilidades/validar.js'
import { JWT_SECRET, MAX_INTENTOS, MINUTOS_BLOQUEO, MINUTOS_CODIGO, MOSTRAR_CODIGO } from '../config/entorno.js'

const MENSAJE_DEBIL = 'La contraseña es débil. Usa 8 o más caracteres con mayúsculas, minúsculas, números y símbolos.'

export const obtCaptcha = (req, res) => {
    res.json(crearCaptcha())
}

export const registro = async (req, res) => {
    if (hayErrores(req, res)) {
        return
    }
    const { nombre, correo, password } = req.body
    if (nivelPassword(password) === 'debil') {
        return res.status(400).json({ error: MENSAJE_DEBIL })
    }
    const repetido = await obtPorCorreo(correo)
    if (repetido) {
        return res.status(400).json({ error: 'Ese correo ya está registrado' })
    }
    const passwordCifrada = await bcrypt.hash(password, 10)
    await inserta(nombre, correo, passwordCifrada, 'usuario')
    res.status(201).json({ mensaje: 'Cuenta creada. Ya puedes ingresar.' })
}

export const login = async (req, res) => {
    if (hayErrores(req, res)) {
        return
    }
    const { correo, password, captchaId, captchaTexto } = req.body

    if (!verificarCaptcha(captchaId, captchaTexto)) {
        return res.status(400).json({ error: 'El captcha es incorrecto. Intenta con el nuevo.' })
    }

    const usuario = await obtPorCorreo(correo)
    if (!usuario || usuario.activo !== 1) {
        return res.status(401).json({ error: 'Correo o contraseña incorrectos' })
    }

    if (usuario.bloqueado_hasta && Date.now() < Number(usuario.bloqueado_hasta)) {
        const segundos = Math.ceil((Number(usuario.bloqueado_hasta) - Date.now()) / 1000)
        return res.status(423).json({ error: 'Cuenta bloqueada. Intenta más tarde.', segundos: segundos })
    }

    let intentos = usuario.intentos
    if (usuario.bloqueado_hasta) {
        intentos = 0
    }

    const correcta = await bcrypt.compare(password, usuario.password)

    if (!correcta) {
        intentos = intentos + 1
        if (intentos >= MAX_INTENTOS) {
            await guardaIntentos(usuario.id, 0, Date.now() + MINUTOS_BLOQUEO * 60 * 1000)
            return res.status(423).json({
                error: `Fallaste ${MAX_INTENTOS} veces. La cuenta se bloqueó por ${MINUTOS_BLOQUEO} minutos.`,
                segundos: MINUTOS_BLOQUEO * 60
            })
        }
        await guardaIntentos(usuario.id, intentos, null)
        return res.status(401).json({ error: `Correo o contraseña incorrectos. Te quedan ${MAX_INTENTOS - intentos} intento(s).` })
    }

    await guardaIntentos(usuario.id, 0, null)
    await registrarAcceso(req, usuario.nombre, 'ingreso')

    const token = jwt.sign({ id: usuario.id }, JWT_SECRET, { expiresIn: '8h' })
    res.json({
        token: token,
        usuario: { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol }
    })
}

export const logout = async (req, res) => {
    await registrarAcceso(req, req.usuario.nombre, 'salida')
    res.json({ mensaje: 'Sesión cerrada' })
}

export const recuperar = async (req, res) => {
    if (hayErrores(req, res)) {
        return
    }
    const respuesta = { mensaje: 'Si el correo está registrado, te enviamos un código de 6 números.' }

    const usuario = await obtPorCorreo(req.body.correo)
    if (!usuario || usuario.activo !== 1) {
        return res.json(respuesta)
    }

    const codigo = String(crypto.randomInt(100000, 1000000))
    await guardaCodigo(usuario.id, codigo, Date.now() + MINUTOS_CODIGO * 60 * 1000)
    await enviarCorreo(usuario.correo, 'Recuperar contraseña', `Tu código es ${codigo}. Vale ${MINUTOS_CODIGO} minutos.`)

    if (MOSTRAR_CODIGO) {
        respuesta.codigoDemo = codigo
    }
    res.json(respuesta)
}

export const restablecer = async (req, res) => {
    if (hayErrores(req, res)) {
        return
    }
    const { correo, codigo, password } = req.body
    const mensajeMalo = 'El código no es válido o ya venció'

    if (nivelPassword(password) === 'debil') {
        return res.status(400).json({ error: MENSAJE_DEBIL })
    }

    const usuario = await obtPorCorreo(correo)
    if (!usuario || usuario.activo !== 1 || !usuario.codigo) {
        return res.status(400).json({ error: mensajeMalo })
    }
    if (Date.now() > Number(usuario.codigo_expira)) {
        return res.status(400).json({ error: mensajeMalo })
    }

    if (usuario.codigo !== codigo) {
        const intentos = usuario.intentos + 1
        if (intentos >= MAX_INTENTOS) {
            await guardaIntentos(usuario.id, 0, Date.now() + MINUTOS_BLOQUEO * 60 * 1000)
            await guardaCodigo(usuario.id, null, null)
            return res.status(423).json({ error: 'Demasiados intentos. Pide un código nuevo en unos minutos.' })
        }
        await guardaIntentos(usuario.id, intentos, null)
        return res.status(400).json({ error: mensajeMalo })
    }

    const passwordCifrada = await bcrypt.hash(password, 10)
    await cambiaPassword(usuario.id, passwordCifrada)
    res.json({ mensaje: 'Contraseña cambiada. Ya puedes ingresar.' })
}
