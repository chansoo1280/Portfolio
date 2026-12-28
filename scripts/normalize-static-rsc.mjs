import { copyFile, readdir, stat } from 'node:fs/promises'
import { join } from 'node:path'

const output = new URL('../out/', import.meta.url)
const root = (await import('node:url')).fileURLToPath(output)
let copied = 0
async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const source = join(directory, entry.name)
    if (!entry.name.startsWith('__next.')) {
      await visit(source)
      continue
    }
    // On Windows Next currently exports segments as nested folders; requests are dotted.
    async function segments(folder, parts) {
      for (const segment of await readdir(folder, { withFileTypes: true })) {
        const path = join(folder, segment.name)
        const names = [...parts, segment.name]
        if (segment.isDirectory()) await segments(path, names)
        else if (segment.name.endsWith('.txt')) {
          const destination = join(directory, names.join('.'))
          if (await stat(destination).then(() => true, () => false)) continue
          await copyFile(path, destination)
          copied++
        }
      }
    }
    await segments(source, [entry.name])
  }
}
await visit(root)
console.log(`Static RSC segments: ${copied} missing flat exports normalized`)