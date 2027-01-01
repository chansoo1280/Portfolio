import type { Project } from '../../content/data-loader'

// next.config의 basePath와 같아야 한다 (정적 export에서 <img>는 basePath를 붙여 주지 않음)
const BASE_PATH = '/Portfolio'

const DETAIL_SIZES = '(max-width: 599px) calc(100vw - 40px), 560px'
const LIST_SIZES = '(max-width: 639px) calc(100vw - 40px), (max-width: 1050px) 42vw, 434px'

export function ProjectPreview({ project, className = '', placement = 'detail' }: {
  project: Project
  className?: string
  placement?: 'detail' | 'list'
}) {
  const src = project.image ? BASE_PATH + project.image : undefined
  const srcSet = src?.endsWith('.png') && project.imageWidths?.length
    ? project.imageWidths.map(width => src.replace(/\.png$/, `-${width}.webp ${width}w`)).join(', ')
    : undefined
  // A small representative image must paint reliably when it becomes visible.
  // Keep gallery thumbnails asynchronous; async representative decoding showed a transient blank in visual QA.
  const image = src ? (
    <img className="project-preview-image" src={src} alt={project.preview} width={project.imageWidth} height={project.imageHeight} style={project.imageWidth && project.imageHeight ? { aspectRatio: `${project.imageWidth} / ${project.imageHeight}` } : undefined} loading="lazy" decoding="sync" />
  ) : null

  return (
    <div className={`project-preview ${className}`}>
      {srcSet && src ? (
        <picture>
          <source media="print" srcSet={src} />
          <source type="image/webp" srcSet={srcSet} sizes={placement === 'list' ? LIST_SIZES : DETAIL_SIZES} />
          {image}
        </picture>
      ) : image ?? (
        <div className="project-preview-placeholder">{project.preview}</div>
      )}
    </div>
  )
}
