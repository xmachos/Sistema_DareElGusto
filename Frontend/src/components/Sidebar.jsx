import { NavLink } from 'react-router'
import { MdDashboardCustomize } from 'react-icons/md'
import { FaUtensils, FaUsers, FaClipboardList, FaBoxOpen } from 'react-icons/fa'
import useSidebarStore from '../store/useSidebarStore'
import useSesionStore from '../store/useSesionStore'

const opciones = [
    { ruta: '/', texto: 'Menú', icono: <FaUtensils size={18} />, roles: ['admin', 'usuario'] },
    { ruta: '/dashboard', texto: 'Dashboard', icono: <MdDashboardCustomize size={20} />, roles: ['admin'] },
    { ruta: '/productos', texto: 'Productos', icono: <FaBoxOpen size={18} />, roles: ['admin'] },
    { ruta: '/usuarios', texto: 'Usuarios', icono: <FaUsers size={18} />, roles: ['admin'] },
    { ruta: '/accesos', texto: 'Accesos', icono: <FaClipboardList size={18} />, roles: ['admin'] }
]

const Sidebar = () => {
    const { abierto, toggleSidebar, cerrarEnCelular } = useSidebarStore()
    const { usuario } = useSesionStore()

    return (
        <>
            {abierto && <div onClick={toggleSidebar} className='md:hidden fixed inset-0 bg-black/40 z-30'></div>}
            <aside className={`bg-primary h-screen ${abierto ? 'fixed md:static z-40 w-64' : 'hidden md:block w-18'}`}>
                <div className='h-16 flex items-center px-5 border-b border-white/10'>
                    <div className='bg-secondary w-9 h-9 rounded-full flex items-center justify-center text-primary font-bold'>
                        {usuario.nombre.charAt(0)}
                    </div>
                    {abierto && (
                        <div className='flex flex-col px-3'>
                            <span className='text-white font-semibold text-sm'>{usuario.nombre}</span>
                            <span className='text-gray-400 text-xs capitalize'>{usuario.rol}</span>
                        </div>
                    )}
                </div>

                <nav className='flex flex-col gap-1 px-3 pt-3'>
                    {opciones.filter((o) => o.roles.includes(usuario.rol)).map((o) => (
                        <NavLink
                            key={o.ruta}
                            to={o.ruta}
                            onClick={cerrarEnCelular}
                            className={({ isActive }) =>
                                isActive
                                    ? `bg-secondary h-10 rounded-lg flex items-center ${abierto ? 'px-5 gap-4' : 'justify-center'}`
                                    : `text-white h-10 flex items-center ${abierto ? 'px-5 gap-4' : 'justify-center'}`
                            }>
                            {o.icono}
                            {abierto && <span>{o.texto}</span>}
                        </NavLink>
                    ))}
                </nav>
            </aside>
        </>
    )
}

export default Sidebar
