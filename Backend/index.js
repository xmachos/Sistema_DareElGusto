import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import fs from 'fs'
import swaggerUi from 'swagger-ui-express'
import authRutas from './rutas/authRutas.js'
import usuarioRutas from './rutas/usuarioRutas.js'
import productoRutas from './rutas/productoRutas.js'
import reporteRutas from './rutas/reporteRutas.js'
import accesoRutas from './rutas/accesoRutas.js'
import { crearUsuariosIniciales } from './config/usuariosIniciales.js'

const app = express()
const puerto = process.env.PORT || 3001
const swagger = JSON.parse(fs.readFileSync(new URL('./swagger.json', import.meta.url)))
const origenes = (process.env.FRONTEND_URL || 'http://localhost:5173').split(',')

app.set('trust proxy', 1)
app.use(cors({ origin: origenes }))
app.use(express.json({ limit: '2mb' }))

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swagger))
app.get('/api-docs.json', (req, res) => res.json(swagger))

app.use('/auth', authRutas)
app.use('/usuarios', usuarioRutas)
app.use('/productos', productoRutas)
app.use('/reportes', reporteRutas)
app.use('/accesos', accesoRutas)

app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message })
})

crearUsuariosIniciales().then(() => {
    app.listen(puerto, () => {
        console.log(`Servidor en http://localhost:${puerto}`)
    })
})
