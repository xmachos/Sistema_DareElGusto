export const detectarNavegador = (userAgent) => {
    let navegador = 'Otro navegador'
    let sistema = 'sistema desconocido'

    if (userAgent.includes('Edg/')) {
        navegador = 'Edge'
    } else if (userAgent.includes('OPR/')) {
        navegador = 'Opera'
    } else if (userAgent.includes('Firefox/')) {
        navegador = 'Firefox'
    } else if (userAgent.includes('Chrome/')) {
        navegador = 'Chrome'
    } else if (userAgent.includes('Safari/')) {
        navegador = 'Safari'
    }

    if (userAgent.includes('Windows')) {
        sistema = 'Windows'
    } else if (userAgent.includes('Android')) {
        sistema = 'Android'
    } else if (userAgent.includes('iPhone')) {
        sistema = 'iPhone'
    } else if (userAgent.includes('Mac OS')) {
        sistema = 'Mac'
    } else if (userAgent.includes('Linux')) {
        sistema = 'Linux'
    }

    return `${navegador} en ${sistema}`
}
