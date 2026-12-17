import { NavLink, useNavigate } from 'react-router'
import { FaBars } from 'react-icons/fa'
import useSidebarStore from '../store/useSidebarStore'
import useSesionStore from '../store/useSesionStore'
import { api } from '../api'

const Topbar = () => {
    const { toggleSidebar } = useSidebarStore()
    const { usuario, salir } = useSesionStore()
    const navigate = useNavigate()

    const cerrarSesion = async () => {
        await api.post('/auth/logout').catch(() => {})
        salir()
        navigate('/')
    }

    return (
        <header className='h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 shadow-sm'>
            <div className='flex items-center gap-3'>
                {usuario && (
                    <button onClick={toggleSidebar} className='text-primary cursor-pointer'>
                        <FaBars size={20} />
                    </button>
                )}
                <h1 className='text-primary font-semibold text-xl'>🍗 DARE EL GUSTO</h1>
            </div>
            <div className='flex items-center gap-3 text-sm'>
                {usuario ? (
                    <>
                        <span className='hidden sm:block text-gray-500'>{usuario.nombre}</span>
                        <button onClick={cerrarSesion} className='bg-primary text-white px-4 py-2 rounded-lg cursor-pointer'>
                            Salir
                        </button>
                    </>
                ) : (
                    <>
                        <NavLink to='/registro' className='text-primary'>Crear cuenta</NavLink>
                        <NavLink to='/login' className='bg-primary text-white px-4 py-2 rounded-lg'>Ingresar</NavLink>
                    </>
                )}
            </div>
        </header>
    )
}

export default Topbar
