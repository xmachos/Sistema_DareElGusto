import PDFDocument from 'pdfkit'
import { obtActivos } from '../modelos/productoModelo.js'
import { ahora } from '../utilidades/fecha.js'

export const obtPdf = async (req, res) => {
    const productos = await obtActivos()

    res.setHeader('Content-Type', 'application/pdf')
    res.setHeader('Content-Disposition', 'attachment; filename=menu-dare-el-gusto.pdf')

    const doc = new PDFDocument({ margin: 40 })
    doc.pipe(res)

    doc.fontSize(20).text('DARE EL GUSTO - Lista de platos')
    doc.fontSize(10).text(`Fecha: ${ahora()}`)
    doc.moveDown()

    productos.forEach((producto) => {
        doc.fontSize(12).text(`${producto.nombre}  (${producto.categoria})  -  Bs ${producto.precio.toFixed(2)}`)
    })

    doc.moveDown()
    doc.fontSize(12).text(`Total de platos: ${productos.length}`)
    doc.end()
}
