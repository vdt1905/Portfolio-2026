import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

/* Runs the Vercel function in api/chat.js during `npm run dev`. */
const devApi = {
  name: 'dev-api',
  configureServer(server) {
    process.env.GEMINI_API_KEY ??= loadEnv('development', process.cwd(), 'GEMINI_').GEMINI_API_KEY ?? ''
    server.middlewares.use('/api/chat', async (req, res) => {
      const chunks = []
      for await (const chunk of req) chunks.push(chunk)
      const { POST } = await server.ssrLoadModule('/api/chat.js')
      const reply = await POST(new Request('http://localhost/api/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: Buffer.concat(chunks) }))
      res.writeHead(reply.status, { 'content-type': 'application/json' })
      res.end(await reply.text())
    })
  },
}

export default defineConfig({ plugins: [react(), devApi] })
