import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { api, textoError } from '../api'
import ModalProducto from '../components/ModalProducto'
import ImagenPlato from '../components/ImagenPlato'

const Productos = () => {
    const [productos, setProductos] = useState([])
    const [modal, setModal] = useState(false)
    const [editando, setEditando] = useState(null)

    const cargar = async () => {
        const res = await api.get('/productos')
        setProductos(res.data)
    }

    useEffect(() => {
        cargar()
    }, [])

    const nuevo = () => {
        setEditando(null)
        setModal(true)
    }

    const editar = (producto) => {
        setEditando(producto)
        setModal(true)
    }

    const guardar = async (datos) => {
        try {
            if (editando) {
                await api.put(`/productos/${editando.id}`, datos)
            } else {
                await api.post('/productos', datos)
            }
            setModal(false)
            cargar()
            Swal.fire({ icon: 'success', title: 'Guardado', timer: 1200, showConfirmButton: false })
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Error', text: textoError(error) })
        }
    }

    const eliminar = async (producto) => {
        const respuesta = await Swal.fire({
            title: `¿Eliminar ${producto.nombre}?`,
            text: 'Se quitará del menú',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        })
        if (respuesta.isConfirmed) {
            await api.delete(`/productos/${producto.id}`)
            cargar()
        }
    }

    return (
        <div className='p-4 md:p-8'>
            <div className='flex justify-between items-center flex-wrap gap-3 mb-6'>
                <h2 className='text-3xl text-primary font-semibold'>Productos</h2>
                <button onClick={nuevo} className='bg-primary text-white px-4 py-2 rounded-lg cursor-pointer'>Nuevo producto</button>
            </div>

            <div className='bg-white border border-gray-100 rounded-xl shadow-xl overflow-x-auto'>
                <table className='w-full text-left'>
                    <thead className='bg-primary text-white'>
                        <tr>
                            <th className='p-3'>Imagen</th>
                            <th className='p-3'>Nombre</th>
                            <th className='p-3'>Categoría</th>
                            <th className='p-3'>Precio</th>
                            <th className='p-3'>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map((p) => (
                            <tr key={p.id} className='border-b border-gray-100'>
                                <td className='p-3'>
                                    <ImagenPlato producto={p} clase='w-14 h-14 object-cover rounded-lg' claseVacio='text-3xl' />
                                </td>
                                <td className='p-3'>{p.nombre}</td>
                                <td className='p-3'>{p.categoria === 'especial' ? 'Especial del domingo' : 'Plato del día'}</td>
                                <td className='p-3'>Bs {p.precio.toFixed(2)}</td>
                                <td className='p-3'>
                                    <div className='flex gap-2'>
                                        <button onClick={() => editar(p)} className='bg-secondary text-primary px-3 py-1 rounded-lg cursor-pointer'>Editar</button>
                                        <button onClick={() => eliminar(p)} className='bg-red-600 text-white px-3 py-1 rounded-lg cursor-pointer'>Eliminar</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {modal && <ModalProducto producto={editando} guardar={guardar} cerrar={() => setModal(false)} />}
        </div>
    )
}

export default Productos
