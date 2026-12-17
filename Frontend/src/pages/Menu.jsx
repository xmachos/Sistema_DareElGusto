import { useEffect, useState } from 'react'
import { api } from '../api'
import ImagenPlato from '../components/ImagenPlato'

const categorias = [
    { valor: '', texto: 'Todo' },
    { valor: 'diario', texto: 'Platos del día' },
    { valor: 'especial', texto: 'Especiales del domingo' }
]

const Menu = () => {
    const [productos, setProductos] = useState([])
    const [filtro, setFiltro] = useState('')

    useEffect(() => {
        api.get('/productos').then((res) => setProductos(res.data))
    }, [])

    const lista = productos.filter((p) => filtro === '' || p.categoria === filtro)

    return (
        <div className='p-4 md:p-8'>
            <h2 className='text-3xl text-primary font-semibold mb-1'>Nuestro menú</h2>
            <p className='text-gray-500 mb-4'>Comida casera todos los días. Los domingos, platos especiales.</p>

            <div className='flex gap-2 flex-wrap mb-6'>
                {categorias.map((c) => (
                    <button
                        key={c.valor}
                        onClick={() => setFiltro(c.valor)}
                        className={`px-4 py-2 rounded-full cursor-pointer ${filtro === c.valor ? 'bg-secondary text-primary' : 'bg-white border border-gray-200 text-gray-600'}`}>
                        {c.texto}
                    </button>
                ))}
            </div>

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
                {lista.map((p) => (
                    <div key={p.id} className='bg-white border border-gray-100 rounded-xl shadow-xl overflow-hidden'>
                        <ImagenPlato producto={p} clase='w-full h-44 object-cover' claseVacio='w-full h-44 bg-amber-100 flex items-center justify-center text-6xl' />
                        <div className='p-4'>
                            <h3 className='text-lg text-primary font-semibold'>{p.nombre}</h3>
                            <p className='text-gray-500 text-sm'>{p.categoria === 'especial' ? 'Especial del domingo' : 'Plato del día'}</p>
                            <p className='text-secondary text-2xl font-semibold mt-2'>Bs {p.precio.toFixed(2)}</p>
                        </div>
                    </div>
                ))}
            </div>
            {lista.length === 0 && <p className='text-gray-500'>No hay platos para mostrar.</p>}
        </div>
    )
}

export default Menu
