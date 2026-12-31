import sharp from 'sharp'
import { readdir } from 'node:fs/promises'
import { join } from 'node:path'

// Regenerate the committed responsive variants after replacing a project PNG.
// Original screenshots and Google Play graphics are never rewritten.
for (const slug of ['kiyo', 'priceview']) {
  const directory = join('public', 'works', slug)
  for (const filename of await readdir(directory)) {
    if (!/^(?:phone-.*|feature-graphic)\.png$/.test(filename)) continue
    const input = join(directory, filename)
    const metadata = await sharp(input).metadata()
    const widths = filename === 'feature-graphic.png'
      ? [420, 560, 840, 1024]
      : [280, 420, 560, Math.min(840, metadata.width)]
    for (const width of [...new Set(widths)]) {
      if (width > metadata.width) continue
      const output = input.replace(/\.png$/, `-${width}.webp`)
      await sharp(input).resize({ width, withoutEnlargement: true }).webp({ quality: 88 }).toFile(output)
    }
  }
}
