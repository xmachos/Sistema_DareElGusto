import { useState } from 'react'
import FuerzaPassword from './FuerzaPassword'

const ModalUsuario = ({ usuario, guardar, cerrar }) => {
    const [nombre, setNombre] = useState(usuario ? usuario.nombre : '')
    const [correo, setCorreo] = useState(usuario ? usuario.correo : '')
    const [rol, setRol] = useState(usuario ? usuario.rol : 'usuario')
    const [password, setPassword] = useState('')

    const enviar = (e) => {
        e.preventDefault()
        guardar({ nombre, correo, rol, password })
    }

    return (
        <div className='fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4'>
            <form onSubmit={enviar} className='bg-white rounded-xl p-6 w-full max-w-md max-h-full overflow-y-auto'>
                <h3 className='text-xl text-primary font-semibold mb-4'>{usuario ? 'Editar usuario' : 'Nuevo usuario'}</h3>

                <label className='text-sm text-gray-600'>Nombre</label>
                <input type='text' value={nombre} onChange={(e) => setNombre(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2 mb-3' />

                <label className='text-sm text-gray-600'>Correo</label>
                <input type='email' value={correo} onChange={(e) => setCorreo(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2 mb-3' />

                <label className='text-sm text-gray-600'>Rol</label>
                <select value={rol} onChange={(e) => setRol(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2 mb-3'>
                    <option value='admin'>Administrador</option>
                    <option value='usuario'>Usuario</option>
                </select>

                {!usuario && (
                    <div className='mb-3'>
                        <label className='text-sm text-gray-600'>Contraseña</label>
                        <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2' />
                        <FuerzaPassword password={password} />
                    </div>
                )}

                <div className='flex gap-3 justify-end'>
                    <button type='button' onClick={cerrar} className='px-4 py-2 rounded-lg border border-gray-300 cursor-pointer'>Cancelar</button>
                    <button type='submit' className='px-4 py-2 rounded-lg bg-primary text-white cursor-pointer'>Guardar</button>
                </div>
            </form>
        </div>
    )
}

export default ModalUsuario
