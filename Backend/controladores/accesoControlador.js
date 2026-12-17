import { obtTodo } from '../modelos/accesoModelo.js'

export const obtAccesos = async (req, res) => {
    const accesos = await obtTodo()
    res.json(accesos)
}
