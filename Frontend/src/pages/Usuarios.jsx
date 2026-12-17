import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { api, textoError } from '../api'
import ModalUsuario from '../components/ModalUsuario'

const Usuarios = () => {
    const [usuarios, setUsuarios] = useState([])
    const [modal, setModal] = useState(false)
    const [editando, setEditando] = useState(null)

    const cargar = async () => {
        const res = await api.get('/usuarios')
        setUsuarios(res.data)
    }

    useEffect(() => {
        cargar()
    }, [])

    const nuevo = () => {
        setEditando(null)
        setModal(true)
    }

    const editar = (usuario) => {
        setEditando(usuario)
        setModal(true)
    }

    const guardar = async (datos) => {
        try {
            if (editando) {
                await api.put(`/usuarios/${editando.id}`, datos)
            } else {
                await api.post('/usuarios', datos)
            }
            setModal(false)
            cargar()
            Swal.fire({ icon: 'success', title: 'Guardado', timer: 1200, showConfirmButton: false })
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Error', text: textoError(error) })
        }
    }

    const eliminar = async (usuario) => {
        const respuesta = await Swal.fire({
            title: `¿Eliminar a ${usuario.nombre}?`,
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        })
        if (respuesta.isConfirmed) {
            try {
                await api.delete(`/usuarios/${usuario.id}`)
                cargar()
            } catch (error) {
                Swal.fire({ icon: 'error', title: 'Error', text: textoError(error) })
            }
        }
    }

    return (
        <div className='p-4 md:p-8'>
            <div className='flex justify-between items-center flex-wrap gap-3 mb-6'>
                <h2 className='text-3xl text-primary font-semibold'>Usuarios</h2>
                <button onClick={nuevo} className='bg-primary text-white px-4 py-2 rounded-lg cursor-pointer'>Nuevo usuario</button>
            </div>

            <div className='bg-white border border-gray-100 rounded-xl shadow-xl overflow-x-auto'>
                <table className='w-full text-left'>
                    <thead className='bg-primary text-white'>
                        <tr>
                            <th className='p-3'>Nombre</th>
                            <th className='p-3'>Correo</th>
                            <th className='p-3'>Rol</th>
                            <th className='p-3'>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {usuarios.map((u) => (
                            <tr key={u.id} className='border-b border-gray-100'>
                                <td className='p-3'>{u.nombre}</td>
                                <td className='p-3'>{u.correo}</td>
                                <td className='p-3 capitalize'>{u.rol}</td>
                                <td className='p-3'>
                                    <div className='flex gap-2 flex-wrap'>
                                        <button onClick={() => editar(u)} className='bg-secondary text-primary px-3 py-1 rounded-lg cursor-pointer'>Editar</button>
                                        <button onClick={() => eliminar(u)} className='bg-red-600 text-white px-3 py-1 rounded-lg cursor-pointer'>Eliminar</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {modal && <ModalUsuario usuario={editando} guardar={guardar} cerrar={() => setModal(false)} />}
        </div>
    )
}

export default Usuarios
