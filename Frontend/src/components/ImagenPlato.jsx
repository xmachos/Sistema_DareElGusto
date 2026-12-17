import { useState } from 'react'

const nombreArchivo = (nombre) => {
    return nombre
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
}

const ImagenPlato = ({ producto, clase, claseVacio }) => {
    const [fallo, setFallo] = useState(false)
    const ruta = producto.imagen || `/imagenes/${nombreArchivo(producto.nombre)}.jpg`

    if (fallo) {
        return <div className={claseVacio}>🍲</div>
    }

    return <img src={ruta} alt={producto.nombre} className={clase} onError={() => setFallo(true)} />
}

export default ImagenPlato
