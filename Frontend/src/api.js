import axios from 'axios'

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001'
})

api.interceptors.request.use((config) => {
    const token = sessionStorage.getItem('token')
    if (token) {
        config.headers.Authorization = `Bearer ${token}`
    }
    return config
})

api.interceptors.response.use(
    (respuesta) => respuesta,
    (error) => {
        if (error.response && error.response.status === 401 && sessionStorage.getItem('token')) {
            sessionStorage.clear()
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

export const textoError = (error) => {
    const datos = error.response && error.response.data
    if (!datos) {
        return 'No se pudo conectar con el servidor'
    }
    if (datos.error) {
        return datos.error
    }
    if (Array.isArray(datos.mensaje)) {
        return datos.mensaje[0].msg
    }
    return 'Ocurrió un error'
}

export const nivelPassword = (password) => {
    let puntos = 0
    if (password.length >= 8) puntos++
    if (/[a-z]/.test(password)) puntos++
    if (/[A-Z]/.test(password)) puntos++
    if (/[0-9]/.test(password)) puntos++
    if (/[^a-zA-Z0-9]/.test(password)) puntos++
    if (puntos === 5) return 'fuerte'
    if (puntos === 4) return 'intermedio'
    return 'debil'
}

export const reducirImagen = (archivo) => {
    return new Promise((resolve) => {
        const lector = new FileReader()
        lector.onload = () => {
            const img = new Image()
            img.onload = () => {
                const escala = Math.min(1, 500 / Math.max(img.width, img.height))
                const canvas = document.createElement('canvas')
                canvas.width = img.width * escala
                canvas.height = img.height * escala
                canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height)
                resolve(canvas.toDataURL('image/jpeg', 0.7))
            }
            img.src = lector.result
        }
        lector.readAsDataURL(archivo)
    })
}
