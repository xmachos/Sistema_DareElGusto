import { useEffect, useState } from 'react'
import { api } from '../api'

const Accesos = () => {
    const [accesos, setAccesos] = useState([])

    useEffect(() => {
        api.get('/accesos').then((res) => setAccesos(res.data))
    }, [])

    return (
        <div className='p-4 md:p-8'>
            <h2 className='text-3xl text-primary font-semibold mb-6'>Bitácora de accesos</h2>

            <div className='bg-white border border-gray-100 rounded-xl shadow-xl overflow-x-auto'>
                <table className='w-full text-left'>
                    <thead className='bg-primary text-white'>
                        <tr>
                            <th className='p-3'>Usuario</th>
                            <th className='p-3'>IP</th>
                            <th className='p-3'>Evento</th>
                            <th className='p-3'>Navegador</th>
                            <th className='p-3'>Fecha y hora</th>
                        </tr>
                    </thead>
                    <tbody>
                        {accesos.map((a) => (
                            <tr key={a.id} className='border-b border-gray-100'>
                                <td className='p-3'>{a.usuario}</td>
                                <td className='p-3'>{a.ip}</td>
                                <td className='p-3'>{a.evento}</td>
                                <td className='p-3'>{a.navegador}</td>
                                <td className='p-3'>{a.fecha}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Accesos
