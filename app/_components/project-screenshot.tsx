import type { ProjectDetailScreenshot } from '../../content/data-loader'
import { ArrowIcon } from './icon'

const BASE_PATH = '/Portfolio'

export function ProjectScreenshot({ screen, hero = false }: { screen: ProjectDetailScreenshot; hero?: boolean }) {
  const src = BASE_PATH + screen.src
  const srcSet = screen.widths.map(width => src.replace(/\.png$/, `-${width}.webp ${width}w`)).join(', ')
  return (
    <figure className="project-case-screenshot">
      <a className="docs-image-link" href={src} target="_blank" rel="noopener noreferrer" aria-label={screen.alt + ' 원본 보기 (새 탭)'}>
        <picture>
          <source media="print" srcSet={src} />
          <source type="image/webp" srcSet={srcSet} sizes={hero ? '190px' : '(max-width: 639px) min(158px, calc(50vw - 26px)), 146px'} />
          <img src={src} alt={screen.alt} width={screen.width} height={screen.height} loading={hero ? 'eager' : 'lazy'} decoding={hero ? 'sync' : 'async'} />
        </picture>
        <figcaption><span>{screen.caption}</span><ArrowIcon direction="up-right" /></figcaption>
      </a>
    </figure>
  )
}
