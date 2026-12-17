import jwt from 'jsonwebtoken'
import { JWT_SECRET } from '../config/entorno.js'
import { obtPorId } from '../modelos/usuarioModelo.js'

export const verificaToken = async (req, res, next) => {
    const cabecera = req.headers.authorization
    if (!cabecera) {
        return res.status(401).json({ error: 'Debes iniciar sesión' })
    }
    try {
        const datos = jwt.verify(cabecera.split(' ')[1], JWT_SECRET)
        const usuario = await obtPorId(datos.id)
        if (!usuario || usuario.activo !== 1) {
            return res.status(401).json({ error: 'Sesión no válida' })
        }
        req.usuario = usuario
        next()
    } catch (error) {
        res.status(401).json({ error: 'Sesión vencida' })
    }
}

export const permiso = (roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.usuario.rol)) {
            return res.status(403).json({ error: 'Tu rol no tiene permiso para esto' })
        }
        next()
    }
}
