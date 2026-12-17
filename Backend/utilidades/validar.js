import { validationResult } from 'express-validator'

export const hayErrores = (req, res) => {
    const resultado = validationResult(req)
    if (!resultado.isEmpty()) {
        res.status(400).json({ mensaje: resultado.array() })
        return true
    }
    return false
}
