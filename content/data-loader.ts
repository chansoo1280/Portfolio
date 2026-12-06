import fs from 'fs/promises'
import path from 'path'
import matter from 'gray-matter'
import { marked } from 'marked'

const CONTENT_DIR = path.join(process.cwd(), 'content')

export interface Project {
  number: number
  title: string
  desc: string
  status: string
  year: string
  tech: string[]
  caseStudy: string
  preview: string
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
      .map(async (file) => {
        const filePath = path.join(dir, file)
        const fileContent = await fs.readFile(filePath, 'utf-8')
        const { data, content } = matter(fileContent)
        return {
          // 01-designing-for-maintainability.md → designing-for-maintainability
          slug: file.replace(/\.md$/, '').replace(/^\d+-/, ''),
          ...data,
          body: content,
          html: marked(content),
        } as unknown as T
      })
  )
  return items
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
