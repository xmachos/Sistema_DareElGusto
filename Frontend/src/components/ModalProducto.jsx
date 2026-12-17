import { useState } from 'react'
import { reducirImagen } from '../api'

const ModalProducto = ({ producto, guardar, cerrar }) => {
    const [nombre, setNombre] = useState(producto ? producto.nombre : '')
    const [categoria, setCategoria] = useState(producto ? producto.categoria : 'diario')
    const [precio, setPrecio] = useState(producto ? producto.precio : '')
    const [imagen, setImagen] = useState(producto ? producto.imagen : '')

    const elegirImagen = async (e) => {
        const archivo = e.target.files[0]
        if (archivo) {
            setImagen(await reducirImagen(archivo))
        }
    }

    const enviar = (e) => {
        e.preventDefault()
        guardar({ nombre, categoria, precio, imagen })
    }

    return (
        <div className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4'>
            <form onSubmit={enviar} className='bg-white rounded-xl p-6 w-full max-w-md max-h-full overflow-y-auto'>
                <h3 className='text-xl text-primary font-semibold mb-4'>{producto ? 'Editar producto' : 'Nuevo producto'}</h3>

                <label className='text-sm text-gray-600'>Nombre</label>
                <input type='text' value={nombre} onChange={(e) => setNombre(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2 mb-3' />

                <label className='text-sm text-gray-600'>Categoría</label>
                <select value={categoria} onChange={(e) => setCategoria(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2 mb-3'>
                    <option value='diario'>Plato del día</option>
                    <option value='especial'>Especial del domingo</option>
                </select>

                <label className='text-sm text-gray-600'>Precio (Bs)</label>
                <input type='number' step='0.5' value={precio} onChange={(e) => setPrecio(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2 mb-3' />

                <label className='text-sm text-gray-600'>Imagen (elige una foto de tu computadora)</label>
                <input type='file' accept='image/*' onChange={elegirImagen} className='w-full mb-3' />
                {imagen && <img src={imagen} alt='' className='w-full h-40 object-cover rounded-lg mb-3' />}

                <div className='flex gap-3 justify-end'>
                    <button type='button' onClick={cerrar} className='px-4 py-2 rounded-lg border border-gray-300 cursor-pointer'>Cancelar</button>
                    <button type='submit' className='px-4 py-2 rounded-lg bg-primary text-white cursor-pointer'>Guardar</button>
                </div>
            </form>
        </div>
    )
}

export default ModalProducto
