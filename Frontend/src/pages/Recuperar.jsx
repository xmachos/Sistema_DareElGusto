import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import Swal from 'sweetalert2'
import { api, textoError } from '../api'
import FuerzaPassword from '../components/FuerzaPassword'

const Recuperar = () => {
    const [paso, setPaso] = useState(1)
    const [correo, setCorreo] = useState('')
    const [codigo, setCodigo] = useState('')
    const [password, setPassword] = useState('')
    const navigate = useNavigate()

    const pedirCodigo = async (e) => {
        e.preventDefault()
        try {
            const res = await api.post('/auth/recuperar', { correo })
            let texto = res.data.mensaje
            if (res.data.codigoDemo) {
                texto = `${texto} (Modo demostración: tu código es ${res.data.codigoDemo})`
            }
            await Swal.fire({ icon: 'info', title: 'Revisa tu correo', text: texto })
            setPaso(2)
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Error', text: textoError(error) })
        }
    }

    const cambiar = async (e) => {
        e.preventDefault()
        try {
            const res = await api.post('/auth/restablecer', { correo, codigo, password })
            await Swal.fire({ icon: 'success', title: 'Listo', text: res.data.mensaje })
            navigate('/login')
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Error', text: textoError(error) })
        }
    }

    return (
        <div className='p-4 flex justify-center'>
            <div className='bg-white border border-gray-100 rounded-xl p-6 shadow-xl w-full max-w-md mt-6'>
                <h2 className='text-2xl text-primary font-semibold mb-4'>Recuperar contraseña</h2>

                {paso === 1 && (
                    <form onSubmit={pedirCodigo}>
                        <p className='text-sm text-gray-500 mb-3'>Escribe tu correo y te enviaremos un código de 6 números.</p>
                        <label className='text-sm text-gray-600'>Correo</label>
                        <input type='email' value={correo} onChange={(e) => setCorreo(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2 mb-3' />
                        <button type='submit' className='w-full bg-primary text-white rounded-lg p-2 cursor-pointer'>Enviar código</button>
                    </form>
                )}

                {paso === 2 && (
                    <form onSubmit={cambiar}>
                        <label className='text-sm text-gray-600'>Código de 6 números</label>
                        <input type='text' value={codigo} onChange={(e) => setCodigo(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2 mb-3' />
                        <label className='text-sm text-gray-600'>Nueva contraseña</label>
                        <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2' />
                        <FuerzaPassword password={password} />
                        <button type='submit' className='w-full bg-primary text-white rounded-lg p-2 mt-4 cursor-pointer'>Cambiar contraseña</button>
                    </form>
                )}

                <p className='text-sm mt-4'>
                    <NavLink to='/login' className='text-primary underline'>Volver a ingresar</NavLink>
                </p>
            </div>
        </div>
    )
}

export default Recuperar
