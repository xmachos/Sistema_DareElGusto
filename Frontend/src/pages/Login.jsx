import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import Swal from 'sweetalert2'
import { api, textoError } from '../api'
import useSesionStore from '../store/useSesionStore'

const Login = () => {
    const [correo, setCorreo] = useState('')
    const [password, setPassword] = useState('')
    const [captchaTexto, setCaptchaTexto] = useState('')
    const [captcha, setCaptcha] = useState({ id: '', imagen: '' })
    const [segundos, setSegundos] = useState(0)
    const { entrar } = useSesionStore()
    const navigate = useNavigate()

    const cargarCaptcha = async () => {
        const res = await api.get('/auth/captcha')
        setCaptcha(res.data)
        setCaptchaTexto('')
    }

    useEffect(() => {
        cargarCaptcha()
    }, [])

    useEffect(() => {
        if (segundos <= 0) {
            return
        }
        const reloj = setTimeout(() => setSegundos(segundos - 1), 1000)
        return () => clearTimeout(reloj)
    }, [segundos])

    const cambiarCorreo = (e) => {
        setCorreo(e.target.value)
        setSegundos(0)
    }

    const ingresar = async (e) => {
        e.preventDefault()
        try {
            const res = await api.post('/auth/login', {
                correo: correo,
                password: password,
                captchaId: captcha.id,
                captchaTexto: captchaTexto
            })
            entrar(res.data.token, res.data.usuario)
            navigate('/')
        } catch (error) {
            if (error.response && error.response.status === 423) {
                setSegundos(error.response.data.segundos)
            }
            Swal.fire({ icon: 'error', title: 'No se pudo ingresar', text: textoError(error) })
            cargarCaptcha()
        }
    }

    const minutos = Math.floor(segundos / 60)
    const resto = String(segundos % 60).padStart(2, '0')

    return (
        <div className='p-4 flex justify-center'>
            <form onSubmit={ingresar} className='bg-white border border-gray-100 rounded-xl p-6 shadow-xl w-full max-w-md mt-6'>
                <h2 className='text-2xl text-primary font-semibold mb-4'>Ingresar</h2>

                <label className='text-sm text-gray-600'>Correo</label>
                <input type='email' value={correo} onChange={cambiarCorreo} className='w-full border border-gray-300 rounded-lg p-2 mb-3' />

                <label className='text-sm text-gray-600'>Contraseña</label>
                <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2 mb-3' />

                <label className='text-sm text-gray-600'>Captcha</label>
                <div className='flex items-center gap-2 mb-2'>
                    <div className='bg-gray-100 rounded-lg' dangerouslySetInnerHTML={{ __html: captcha.imagen }}></div>
                    <button type='button' onClick={cargarCaptcha} className='text-primary underline text-sm cursor-pointer'>Otro</button>
                </div>
                <input type='text' value={captchaTexto} onChange={(e) => setCaptchaTexto(e.target.value)} className='w-full border border-gray-300 rounded-lg p-2 mb-3' />

                {segundos > 0 && (
                    <p className='bg-red-100 text-red-700 rounded-lg p-2 text-sm mb-3'>
                        Cuenta bloqueada. Podrás intentar en {minutos}:{resto}
                    </p>
                )}

                <button type='submit' disabled={segundos > 0} className='w-full bg-primary text-white rounded-lg p-2 cursor-pointer disabled:opacity-50'>
                    Ingresar
                </button>

                <div className='flex justify-between text-sm mt-4'>
                    <NavLink to='/recuperar' className='text-primary underline'>¿Olvidaste tu contraseña?</NavLink>
                    <NavLink to='/registro' className='text-primary underline'>Crear cuenta</NavLink>
                </div>
            </form>
        </div>
    )
}

export default Login
