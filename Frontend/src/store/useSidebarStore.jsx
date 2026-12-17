import { create } from 'zustand'

const useSidebarStore = create((set) => ({
    abierto: window.innerWidth >= 768,
    toggleSidebar: () => set((state) => ({ abierto: !state.abierto })),
    cerrarEnCelular: () => set((state) => ({ abierto: window.innerWidth >= 768 ? state.abierto : false }))
}))

export default useSidebarStore
