import bcrypt from 'bcryptjs'
import { pool } from './bd.js'

export const crearUsuariosIniciales = async () => {
    const [filas] = await pool.query('SELECT COUNT(*) AS total FROM usuarios')
    if (filas[0].total > 0) {
        return
    }
    const claveAdmin = await bcrypt.hash('Admin123*', 10)
    await pool.query('INSERT INTO usuarios (nombre, correo, password, rol) VALUES (?, ?, ?, ?)', [
        'Administrador', 'admin@dareelgusto.com', claveAdmin, 'admin'
    ])
    console.log('Usuarios creados: admin@dareelgusto.com / Admin123*')
}
