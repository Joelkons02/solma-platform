import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const detailPages = ['about', 'mission', 'projects', 'governance', 'contact']
const entries = ['index', ...detailPages].map((page) =>
  fileURLToPath(new URL('./' + page + '.html', import.meta.url))
)

export default defineConfig({
  appType: 'mpa',
  plugins: [
    react(),
    {
      name: 'local-clean-urls',
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          const { pathname, search } = new URL(request.url, 'http://localhost')
          const page = pathname.slice(1).replace(/\/$/, '')
          if (detailPages.includes(page)) request.url = '/' + page + '.html' + search
          next()
        })
      },
    },
  ],
  build: {
    rollupOptions: {
      input: entries,
    },
  },
})
