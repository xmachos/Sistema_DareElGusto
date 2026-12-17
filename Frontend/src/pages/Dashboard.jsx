import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'
import { api, textoError } from '../api'
import BarrasPrecios from '../components/charts/BarrasPrecios'

const Dashboard = () => {
    const [productos, setProductos] = useState([])

    useEffect(() => {
        api.get('/productos').then((res) => setProductos(res.data))
    }, [])

    const descargarPdf = async () => {
        try {
            const res = await api.get('/reportes/pdf', { responseType: 'blob' })
            const url = window.URL.createObjectURL(res.data)
            const enlace = document.createElement('a')
            enlace.href = url
            enlace.download = 'menu-dare-el-gusto.pdf'
            enlace.click()
            window.URL.revokeObjectURL(url)
        } catch (error) {
            Swal.fire({ icon: 'error', title: 'Error', text: textoError(error) })
        }
    }

    return (
        <div className='p-4 md:p-8'>
            <div className='flex justify-between items-center flex-wrap gap-3 mb-6'>
                <h2 className='text-3xl text-primary font-semibold'>Dashboard</h2>
                <button onClick={descargarPdf} className='bg-secondary text-primary font-semibold px-4 py-2 rounded-lg cursor-pointer'>
                    Descargar reporte PDF
                </button>
            </div>

            <div className='bg-white border border-gray-100 rounded-xl p-6 shadow-xl'>
                <h3 className='text-lg text-primary font-semibold mb-3'>Precio de cada plato (Bs)</h3>
                <BarrasPrecios datos={productos} />
            </div>
        </div>
    )
}

export default Dashboard
