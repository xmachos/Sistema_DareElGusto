import bcrypt from 'bcryptjs'
import { obtActivos, obtPorCorreo, inserta, actualiza, elimina } from '../modelos/usuarioModelo.js'
import { nivelPassword } from '../utilidades/password.js'
import { hayErrores } from '../utilidades/validar.js'

const MENSAJE_DEBIL = 'La contraseña es débil. Usa 8 o más caracteres con mayúsculas, minúsculas, números y símbolos.'

export const obtUsuarios = async (req, res) => {
    const usuarios = await obtActivos()
    res.json(usuarios)
}

export const insertUsuarios = async (req, res) => {
    if (hayErrores(req, res)) {
        return
    }
    const { nombre, correo, rol, password } = req.body
    if (nivelPassword(password) === 'debil') {
        return res.status(400).json({ error: MENSAJE_DEBIL })
    }
    const repetido = await obtPorCorreo(correo)
    if (repetido) {
        return res.status(400).json({ error: 'Ese correo ya está registrado' })
    }
    const passwordCifrada = await bcrypt.hash(password, 10)
    const usuarioNuevo = await inserta(nombre, correo, passwordCifrada, rol)
    res.status(201).json(usuarioNuevo)
}

export const actualizarUsuarios = async (req, res) => {
    if (hayErrores(req, res)) {
        return
    }
    const { nombre, correo, rol } = req.body
    const repetido = await obtPorCorreo(correo)
    if (repetido && repetido.id !== Number(req.params.id)) {
        return res.status(400).json({ error: 'Ese correo ya lo usa otro usuario' })
    }
    if (Number(req.params.id) === req.usuario.id && rol !== 'admin') {
        return res.status(400).json({ error: 'No puedes quitarte el rol de administrador' })
    }
    const id = await actualiza(req.params.id, nombre, correo, rol)
    res.json({ mensaje: `Se actualizó el usuario con id:${id}` })
}

export const eliminarUsuarios = async (req, res) => {
    if (Number(req.params.id) === req.usuario.id) {
        return res.status(400).json({ error: 'No puedes eliminarte a ti mismo' })
    }
    const id = await elimina(req.params.id)
    res.json({ mensaje: `Se eliminó el usuario con id:${id}` })
}
