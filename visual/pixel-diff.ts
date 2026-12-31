import sharp from 'sharp'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

export interface Rect { x: number; y: number; width: number; height: number }
export interface ImageEvidence { source: string; original: string; alt: string; rect: Rect; style: string[]; transformContext: string | null }
export interface ElementEvidence { tag: string; text: string; label: string | null; href: string | null; current: string | null; rect: Rect; style: string[] }
export interface CaptureEvidence { aria: string; document: number[]; elements: ElementEvidence[]; images: ImageEvidence[] }

// Codec allowances are confined to an image with identical original bytes, name, alt and rendered style.
export function sameOriginal(a: ImageEvidence, b: ImageEvidence, beforeRoot: string, afterRoot: string) {
  if (!a.original.startsWith('/Portfolio/works/') || a.original !== b.original || a.alt !== b.alt ||
      a.source === b.source || !/-(\d+)\.webp$/.test(b.source) || JSON.stringify(a.style) !== JSON.stringify(b.style) ||
      a.transformContext !== b.transformContext) return false
  try {
    const hash = (root: string) => createHash('sha256').update(readFileSync(resolve(root, '.' + a.original.slice('/Portfolio'.length)))).digest('hex')
    return hash(beforeRoot) === hash(afterRoot)
  } catch { return false }
}

export async function pixelDifference(before: Buffer, after: Buffer, images: ImageEvidence[], renderUnchanged = true) {
  const [a,b] = await Promise.all([before,after].map(png => sharp(png).removeAlpha().toColourspace('srgb').raw().toBuffer({ resolveWithObject: true })))
  const { width, height } = a.info
  if (b.info.width !== width || b.info.height !== height) {
    // Dimension regressions still deserve a real diff: align at top-left, mark
    // all newly exposed/removed pixels and differences in the overlap red.
    const w = Math.max(width,b.info.width), h = Math.max(height,b.info.height)
    const output = Buffer.alloc(w*h*3)
    for (let y=0; y<h; y++) for (let x=0; x<w; x++) {
      const offset = (y*w+x)*3
      const inA = x<width && y<height, inB = x<b.info.width && y<b.info.height
      const ao = (y*width+x)*3, bo = (y*b.info.width+x)*3
      const mismatch = inA !== inB || (inA && inB && (a.data[ao]!==b.data[bo] || a.data[ao+1]!==b.data[bo+1] || a.data[ao+2]!==b.data[bo+2]))
      if (mismatch) {
        output[offset]=255; output[offset+1]=0; output[offset+2]=80
      } else {
        const grey = inA ? Math.round((a.data[ao]+a.data[ao+1]+a.data[ao+2])/3*0.25+185) : 255
        output[offset]=grey; output[offset+1]=grey; output[offset+2]=grey
      }
    }
    const diff = await sharp(output,{raw:{width:w,height:h,channels:3}}).png().toBuffer()
    return { dimensions: [width,height,b.info.width,b.info.height], unexpected: -1, changed: -1, quantizationNoise: -1, imageEdgeChanged: -1, imageEdgeMax: -1, imageStats: [], diff }
  }
  const mask = new Uint8Array(width * height)
  const edgeMask = new Uint8Array(width * height)
  const stats = images.map(image => ({ name: image.alt, pixels: 0, abs: 0, strong: 0, changed: 0 }))
  images.forEach((image, index) => {
    const x0 = Math.max(0, Math.floor(image.rect.x)), x1 = Math.min(width, Math.ceil(image.rect.x + image.rect.width))
    const y0 = Math.max(0, Math.floor(image.rect.y)), y1 = Math.min(height, Math.ceil(image.rect.y + image.rect.height))
    if (x1 <= x0 || y1 <= y0) return
    for (let y = y0; y < y1; y++) mask.fill(index+1, y*width+x0, y*width+x1)
    // Fractional composited translations can paint the adjacent raster edge.
    // Only matching-original transformed images get a one-pixel edge classification;
    // max 8 channel levels, calibrated from the 35 actual boundary pixels (max 6).
    const fractional = [image.rect.x,image.rect.y,image.rect.x+image.rect.width,image.rect.y+image.rect.height].some(n => n !== Math.round(n))
    if (image.transformContext && fractional) {
      const left = Math.max(0,x0-1), right = Math.min(width,x1+1)
      for (let y = Math.max(0,y0-1); y < Math.min(height,y1+1); y++) edgeMask.fill(1, y*width+left, y*width+right)
    }
  })
  const output = Buffer.alloc(width*height*3)
  let changed = 0, unexpected = 0, quantizationNoise = 0, imageEdgeChanged = 0, imageEdgeMax = 0
  for (let p=0, offset=0; p < mask.length; p++, offset+=3) {
    const r = Math.abs(a.data[offset]-b.data[offset]), g = Math.abs(a.data[offset+1]-b.data[offset+1]), bl = Math.abs(a.data[offset+2]-b.data[offset+2])
    const maximum = Math.max(r,g,bl)
    const stat = stats[mask[p]-1]
    if (stat) {
      stat.pixels++
      stat.abs += r+g+bl
      if (maximum > 32) stat.strong++
      if (maximum > 0) stat.changed++
    }
    if (maximum) {
      changed++
      const edge = !stat && edgeMask[p] && maximum <= 8
      const noise = !stat && !edge && maximum === 1
      if (edge) {
        imageEdgeChanged++
        imageEdgeMax = Math.max(imageEdgeMax, maximum)
      } else if (noise) quantizationNoise++
      else if (!stat) unexpected++
      // Cyan: real codec difference. Yellow: separately counted subpixel/quantization.
      // Red: unapproved UI pixel difference.
      output[offset] = stat ? 0 : 255
      output[offset+1] = stat ? 180 : edge || noise ? 220 : 0
      output[offset+2] = stat ? 255 : edge || noise ? 0 : 80
    } else {
      const grey = Math.round((a.data[offset]+a.data[offset+1]+a.data[offset+2])/3 * 0.25 + 185)
      output[offset] = grey; output[offset+1] = grey; output[offset+2] = grey
    }
  }
  return {
    dimensions: [width,height,width,height], unexpected, changed, quantizationNoise, imageEdgeChanged, imageEdgeMax,
    imageStats: stats.map(s => ({ name: s.name, pixels: s.pixels, mae: s.pixels ? s.abs/(3*s.pixels) : 0, strongRatio: s.pixels ? s.strong/s.pixels : 0, changed: s.changed })),
    diff: changed || renderUnchanged ? await sharp(output, { raw: { width,height,channels:3 } }).png().toBuffer() : null,
  }
}
