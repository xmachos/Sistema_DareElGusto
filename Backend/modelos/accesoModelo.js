import { pool } from '../config/bd.js'
import { ahora } from '../utilidades/fecha.js'

export const inserta = async (usuario, ip, evento, navegador) => {
    await pool.query(
        'INSERT INTO accesos (usuario, ip, evento, navegador, fecha) VALUES (?, ?, ?, ?, ?)',
        [usuario, ip, evento, navegador, ahora()]
    )
}

export const obtTodo = async () => {
    const [accesos] = await pool.query('SELECT * FROM accesos ORDER BY id DESC LIMIT 100')
    return accesos
}
