import { createServer } from 'node:http'
import { createReadStream, existsSync, readdirSync, statSync } from 'node:fs'
import { dirname, extname, join, relative, resolve, sep } from 'node:path'

const basePath = '/Portfolio'
const types: Record<string, string> = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.avif': 'image/avif', '.ico': 'image/x-icon', '.woff': 'font/woff',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
}

export function exportedRoutes(root: string): string[] {
  if (!existsSync(join(root, 'index.html'))) throw new Error(`Static export missing: ${root}. Run npm run build first.`)
  const walk = (directory: string): string[] => readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const file = join(directory, entry.name)
    if (entry.isDirectory() && entry.name !== '_next') return walk(file)
    if (entry.isFile() && entry.name === 'index.html') {
      const route = relative(root, dirname(file)).split(sep).join('/')
      return [basePath + '/' + (route ? route + '/' : '')]
    }
    return []
  })
  return walk(root).sort()
}

export async function serveExport(root: string) {
  const server = createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost')
    const pathname = decodeURIComponent(url.pathname)
    if (!pathname.startsWith(basePath + '/')) { res.writeHead(404).end(); return }
    let file = resolve(root, '.' + pathname.slice(basePath.length))
    if (relative(root, file).startsWith('..')) { res.writeHead(403).end(); return }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')
    const found = existsSync(file) && statSync(file).isFile()
    if (!found) file = join(root, '404.html')
    res.writeHead(found ? 200 : 404, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' })
    createReadStream(file).pipe(res)
  })
  await new Promise<void>(resolveListen => server.listen(0, '127.0.0.1', resolveListen))
  const address = server.address()
  if (!address || typeof address === 'string') throw new Error('Visual server address unavailable')
  return { origin: `http://127.0.0.1:${address.port}`, close: () => new Promise<void>(resolveClose => server.close(() => resolveClose())) }
}
