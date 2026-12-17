export const nivelPassword = (password) => {
    let puntos = 0
    if (password.length >= 8) {
        puntos = puntos + 1
    }
    if (/[a-z]/.test(password)) {
        puntos = puntos + 1
    }
    if (/[A-Z]/.test(password)) {
        puntos = puntos + 1
    }
    if (/[0-9]/.test(password)) {
        puntos = puntos + 1
    }
    if (/[^a-zA-Z0-9]/.test(password)) {
        puntos = puntos + 1
    }

    if (puntos === 5) {
        return 'fuerte'
    }
    if (puntos === 4) {
        return 'intermedio'
    }
    return 'debil'
}
