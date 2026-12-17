import { create } from 'zustand'

const guardado = sessionStorage.getItem('usuario')

const useSesionStore = create((set) => ({
    usuario: guardado ? JSON.parse(guardado) : null,
    entrar: (token, usuario) => {
        sessionStorage.setItem('token', token)
        sessionStorage.setItem('usuario', JSON.stringify(usuario))
        set({ usuario: usuario })
    },
    salir: () => {
        sessionStorage.clear()
        set({ usuario: null })
    }
}))

export default useSesionStore
