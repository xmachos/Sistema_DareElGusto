import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import Swal from 'sweetalert2'
import { api, textoError } from '../api'
import FuerzaPassword from '../components/FuerzaPassword'

const Registro = () => {
    const [nombre, setNombre] = useState('')
    const [correo, setCorreo] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const registrar = async (e) => {
        e.preventDefault()
        try {
            const res = await api.post('/auth/registro', { nombre, correo, password })
            await Swal.fire({ icon: 'success', title: 'Listo', text: res.data.mensaje })
            navigate('/login')
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'No se pudo crear la cuenta', text: textoError(error) })
        }
    }

    return (
        <div className='p-4 flex justify-center'>
            <form onSubmit={registrar} className='bg-white border border-gray-100 rounded-xl p-6 shadow-xl w-full max-w-md mt-6'>
                <h2 className='text-2xl text-primary font-semibold mb-4'>Crear cuenta</h2>

                <label className='text-sm text-gray-600'>Nombre</label>
                <input type='text' value={nombre} onChange={(e) => setNombre(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2 mb-3' />

                <label className='text-sm text-gray-600'>Correo</label>
                <input type='email' value={correo} onChange={(e) => setCorreo(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2 mb-3' />

                <label className='text-sm text-gray-600'>Contraseña</label>
                <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2' />
                <FuerzaPassword password={password} />

                <button type='submit' className='w-full bg-primary text-white rounded-lg p-2 mt-4 cursor-pointer'>Crear cuenta</button>
                <p className='text-sm mt-4'>
                    ¿Ya tienes cuenta? <NavLink to='/login' className='text-primary underline'>Ingresar</NavLink>
                </p>
            </form>
        </div>
    )
}

export default Registro
