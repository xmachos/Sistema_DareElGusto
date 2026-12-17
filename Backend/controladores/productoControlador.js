import { obtActivos, inserta, actualiza, elimina } from '../modelos/productoModelo.js'
import { hayErrores } from '../utilidades/validar.js'

export const obtProductos = async (req, res) => {
    const productos = await obtActivos()
    res.json(productos)
}

export const insertProductos = async (req, res) => {
    if (hayErrores(req, res)) {
        return
    }
    const productoNuevo = await inserta(req.body)
    res.status(201).json(productoNuevo)
}

export const actualizarProductos = async (req, res) => {
    if (hayErrores(req, res)) {
        return
    }
    const id = await actualiza(req.params.id, req.body)
    res.json({ mensaje: `Se actualizó el producto con id:${id}` })
}

export const eliminarProductos = async (req, res) => {
    const id = await elimina(req.params.id)
    res.json({ mensaje: `Se eliminó el producto con id:${id}` })
}
