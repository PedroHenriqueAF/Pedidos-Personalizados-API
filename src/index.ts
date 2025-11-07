import express from 'express'
import cors from 'cors'
import { createProxyMiddleware } from 'http-proxy-middleware'

const app = express()
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8080'

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:3000'], credentials: false }))
app.use(express.json())

// Health
app.get('/health', (_req: express.Request, res: express.Response) => res.json({ ok: true }))

// Proxy all /api requests to Java backend
app.use(
  '/api',
  createProxyMiddleware({
    target: BACKEND_URL,
    changeOrigin: true,
    xfwd: true,
  })
)

app.listen(PORT, () => {
  console.log(`[api] listening on http://localhost:${PORT} -> backend ${BACKEND_URL}`)
})


