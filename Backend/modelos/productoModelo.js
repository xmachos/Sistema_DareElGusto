import { pool } from '../config/bd.js'

export const obtActivos = async () => {
    const [productos] = await pool.query('SELECT * FROM productos WHERE activo = 1 ORDER BY id')
    return productos
}

export const inserta = async (producto) => {
    const { nombre, categoria, precio, imagen } = producto
    const [resultado] = await pool.query(
        'INSERT INTO productos (nombre, categoria, precio, imagen) VALUES (?, ?, ?, ?)',
        [nombre, categoria, precio, imagen || null]
    )
    return { id: resultado.insertId }
}

export const actualiza = async (id, producto) => {
    const { nombre, categoria, precio, imagen } = producto
    await pool.query(
        'UPDATE productos SET nombre = ?, categoria = ?, precio = ?, imagen = ? WHERE id = ?',
        [nombre, categoria, precio, imagen || null, id]
    )
    return id
}

export const elimina = async (id) => {
    await pool.query('UPDATE productos SET activo = 0 WHERE id = ?', [id])
    return id
}
