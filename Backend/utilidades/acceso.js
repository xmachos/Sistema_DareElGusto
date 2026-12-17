import { inserta } from '../modelos/accesoModelo.js'
import { detectarNavegador } from './navegador.js'

export const registrarAcceso = async (req, usuario, evento) => {
    let ip = req.ip || 'desconocida'
    if (ip.startsWith('::ffff:')) {
        ip = ip.slice(7)
    }
    if (ip === '::1') {
        ip = '127.0.0.1'
    }
    const navegador = detectarNavegador(req.headers['user-agent'] || '')
    await inserta(usuario, ip, evento, navegador)
}
