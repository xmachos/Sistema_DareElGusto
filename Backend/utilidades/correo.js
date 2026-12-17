import nodemailer from 'nodemailer'
import 'dotenv/config'

export const enviarCorreo = async (destino, asunto, texto) => {
    if (!process.env.SMTP_HOST) {
        console.log(`CORREO para ${destino}: ${asunto} - ${texto}`)
        return
    }
    const transporte = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
    })
    await transporte.sendMail({ from: process.env.SMTP_USER, to: destino, subject: asunto, text: texto })
}
