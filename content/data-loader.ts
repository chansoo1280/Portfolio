import fs from 'fs/promises'
import path from 'path'
import matter from 'gray-matter'
import { marked } from 'marked'

const CONTENT_DIR = path.join(process.cwd(), 'content')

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
  links?: { label: string; url: string }[]
  body: string
  html: string
  [key: string]: unknown
}

export interface EngineeringArticle {
  slug: string
  number: number
  category: string
  title: string
  desc: string
  readTime: string
  body: string
  html: string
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
        const content = raw.replace(/^\s*# .*\n+/, '')
        return {
          // 01-designing-for-maintainability.md → designing-for-maintainability
          slug: file.replace(/\.md$/, '').replace(/^\d+-/, ''),
          ...data,
          body: content,
          html: marked(content),
        } as unknown as T
      })
  )
  return items.filter((item): item is T => item !== null)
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
