import svgCaptcha from 'svg-captcha'
import crypto from 'crypto'

const captchas = new Map()

export const crearCaptcha = () => {
    const captcha = svgCaptcha.create({ size: 5, noise: 3, ignoreChars: '0oO1iIl' })
    const id = crypto.randomUUID()
    captchas.set(id, { texto: captcha.text.toLowerCase(), vence: Date.now() + 3 * 60 * 1000 })
    return { id: id, imagen: captcha.data }
}

export const verificarCaptcha = (id, texto) => {
    const captcha = captchas.get(id)
    captchas.delete(id)
    if (!captcha) {
        return false
    }
    if (Date.now() > captcha.vence) {
        return false
    }
    return String(texto).trim().toLowerCase() === captcha.texto
}
