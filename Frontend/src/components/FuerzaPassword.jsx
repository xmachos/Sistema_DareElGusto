import { nivelPassword } from '../api'

const FuerzaPassword = ({ password }) => {
    if (!password) {
        return null
    }
    const nivel = nivelPassword(password)
    const colores = { debil: 'bg-red-500', intermedio: 'bg-yellow-500', fuerte: 'bg-green-500' }
    const anchos = { debil: 'w-1/3', intermedio: 'w-2/3', fuerte: 'w-full' }
    const textos = { debil: 'Débil', intermedio: 'Intermedia', fuerte: 'Fuerte' }

    return (
        <div className='mt-1'>
            <div className='h-2 bg-gray-200 rounded'>
                <div className={`h-2 rounded ${colores[nivel]} ${anchos[nivel]}`}></div>
            </div>
            <p className='text-xs text-gray-500 mt-1'>Contraseña: {textos[nivel]}</p>
        </div>
    )
}

export default FuerzaPassword
