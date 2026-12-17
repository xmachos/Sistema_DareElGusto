import { pool } from '../config/bd.js'

const columnas = 'id, nombre, correo, rol, activo'

export const obtActivos = async () => {
    const [usuarios] = await pool.query(`SELECT ${columnas} FROM usuarios WHERE activo = 1 ORDER BY id`)
    return usuarios
}

export const obtPorId = async (id) => {
    const [usuarios] = await pool.query('SELECT * FROM usuarios WHERE id = ?', [id])
    return usuarios[0]
}

export const obtPorCorreo = async (correo) => {
    const [usuarios] = await pool.query('SELECT * FROM usuarios WHERE correo = ?', [correo])
    return usuarios[0]
}

export const inserta = async (nombre, correo, password, rol) => {
    const [resultado] = await pool.query(
        'INSERT INTO usuarios (nombre, correo, password, rol) VALUES (?, ?, ?, ?)',
        [nombre, correo, password, rol]
    )
    return { id: resultado.insertId }
}

export const actualiza = async (id, nombre, correo, rol) => {
    await pool.query('UPDATE usuarios SET nombre = ?, correo = ?, rol = ? WHERE id = ?', [nombre, correo, rol, id])
    return id
}

export const cambiaPassword = async (id, password) => {
    await pool.query(
        'UPDATE usuarios SET password = ?, intentos = 0, bloqueado_hasta = NULL, codigo = NULL, codigo_expira = NULL WHERE id = ?',
        [password, id]
    )
}

export const elimina = async (id) => {
    await pool.query('UPDATE usuarios SET activo = 0 WHERE id = ?', [id])
    return id
}

export const guardaIntentos = async (id, intentos, bloqueadoHasta) => {
    await pool.query('UPDATE usuarios SET intentos = ?, bloqueado_hasta = ? WHERE id = ?', [intentos, bloqueadoHasta, id])
}

export const guardaCodigo = async (id, codigo, expira) => {
    await pool.query('UPDATE usuarios SET codigo = ?, codigo_expira = ? WHERE id = ?', [codigo, expira, id])
}
