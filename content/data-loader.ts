import fs from 'fs/promises'
import path from 'path'
import matter from 'gray-matter'
import { marked, Renderer } from 'marked'
import { ARTICLE_DIAGRAMS, renderArticleDiagram, type ArticleDiagram } from './article-diagrams'

const CONTENT_DIR = path.join(process.cwd(), 'content')

export interface ProjectDetailScreenshot {
  src: string
  alt: string
  caption: string
  width: number
  height: number
  widths: number[]
}

export interface ProjectStoryVisual {
  kind: 'comparison' | 'examples' | 'flow' | 'migration'
  caption: string
  items: { label: string; detail: string; chosen?: boolean }[]
}

export interface ProjectDetailStory {
  question: string
  answer: string
  text: string
  screenshot?: number
  metrics?: { value: string; label: string }[]
  visual?: ProjectStoryVisual
  note?: string
}

export interface ProjectDetail {
  intro: string
  platform: string
  startedYear: string
  renewedYear: string
  role: string
  theme: 'violet' | 'green'
  links?: { label: string; url: string }[]
  features: { title: string; description: string }[]
  screenshots: ProjectDetailScreenshot[]
  stories?: ProjectDetailStory[]
  relatedArticles?: string[]
}

export interface Project {
  slug: string
  number: number
  title: string
  desc: string
  status: string
  year: string
  tech: string[]
  preview: string
  /** public/ 기준 이미지 경로 (예: /works/kiyo/feature-graphic.png) */
  image?: string
  imageWidth?: number
  imageHeight?: number
  /** Widths of committed responsive WebP variants for the PNG image. */
  imageWidths?: number[]
  links?: { label: string; url: string }[]
  detail?: ProjectDetail
  body: string
  html: string
  [key: string]: unknown
}

export interface ArticleHeading { id: string; title: string }

export interface EngineeringArticle {
  slug: string
  number: number
  category: string
  title: string
  desc: string
  readTime: string
  body: string
  html: string
  headings: ArticleHeading[]
  diagram?: ArticleDiagram
  [key: string]: unknown
}

export interface ContentData {
  projects: Project[]
  engineering: EngineeringArticle[]
}

async function loadMarkdownFiles<T extends Record<string, unknown>>(
  dir: string
): Promise<T[]> {
  const files = await fs.readdir(dir)
  const items = await Promise.all(
    files
      .filter((f) => f.endsWith('.md'))
      .sort()
      .map(async (file): Promise<T | null> => {
        const filePath = path.join(dir, file)
        const fileContent = await fs.readFile(filePath, 'utf-8')
        const { data, content: raw } = matter(fileContent)
        if (data.hidden === true) return null
        // 페이지가 제목을 따로 보여주므로 본문 맨 앞의 '# 제목' 줄은 뺀다
        const content = raw.replace(/\r\n?/g, '\n').replace(/^\s*# [^\n]*\n+/, '')
        const slug = file.replace(/\.md$/, '').replace(/^\d+-/, '')
        const diagram = ARTICLE_DIAGRAMS[slug]
        const headings: ArticleHeading[] = []
        const renderer = new Renderer()
        renderer.heading = function (token) {
          if (token.depth !== 2) return Renderer.prototype.heading.call(this, token)
          const id = `section-${headings.length + 1}`
          headings.push({ id, title: token.text })
          const heading = `<h2 id="${id}">${this.parser.parseInline(token.tokens)}</h2>\n`
          // The trusted, code-authored diagram augments exactly this article's corresponding heading.
          return heading + (diagram?.heading === token.text ? renderArticleDiagram(diagram) : '')
        }
        return {
          slug,
          ...data,
          body: content,
          html: marked.parse(content, { renderer, async: false }),
          headings,
          diagram,
        } as unknown as T
      })
  )
  return items.filter((item) => item !== null) as T[]
}

export async function loadProjects(): Promise<Project[]> {
  const projectsDir = path.join(CONTENT_DIR, 'projects')
  return loadMarkdownFiles<Project>(projectsDir)
}

export async function loadEngineeringArticles(): Promise<EngineeringArticle[]> {
  const engineeringDir = path.join(CONTENT_DIR, 'engineering')
  return loadMarkdownFiles<EngineeringArticle>(engineeringDir)
}

export async function loadContent(): Promise<ContentData> {
  const [projects, engineering] = await Promise.all([
    loadProjects(),
    loadEngineeringArticles(),
  ])
  return { projects, engineering }
}
