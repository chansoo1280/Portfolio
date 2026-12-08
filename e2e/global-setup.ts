import { createReadStream, existsSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { PORT } from '../playwright.config'

const OUT_DIR = join(process.cwd(), 'out')
const BASE_PATH = '/Portfolio'

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}

/** GitHub Pages처럼 out/ 폴더를 /Portfolio 아래에 서빙하는 작은 정적 서버 */
export default async function globalSetup() {
  if (!existsSync(OUT_DIR)) {
    throw new Error('out/ 폴더가 없습니다. 먼저 `npm run build`를 실행하세요.')
  }

  const server = createServer((req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost')
    const pathname = decodeURIComponent(url.pathname)
    if (!pathname.startsWith(BASE_PATH)) {
      res.writeHead(404).end()
      return
    }

    let file = normalize(join(OUT_DIR, pathname.slice(BASE_PATH.length)))
    if (!file.startsWith(OUT_DIR)) {
      res.writeHead(403).end()
      return
    }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html')

    if (!existsSync(file)) {
      res.writeHead(404, { 'Content-Type': TYPES['.html'] })
      createReadStream(join(OUT_DIR, '404.html')).pipe(res)
      return
    }

    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' })
    createReadStream(file).pipe(res)
  })

  await new Promise<void>((resolve) => server.listen(PORT, resolve))
  return () => new Promise<void>((resolve) => server.close(() => resolve()))
}
