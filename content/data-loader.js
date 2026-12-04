import fs from 'fs/promises'
import path from 'path'
import matter from 'gray-matter'
import { marked } from 'marked'

const CONTENT_DIR = path.join(process.cwd(), 'content')

export async function loadProjects() {
  const projectsDir = path.join(CONTENT_DIR, 'projects')
  const files = await fs.readdir(projectsDir)
  const projects = await Promise.all(
    files
      .filter((f) => f.endsWith('.md'))
      .sort()
      .map(async (file) => {
        const filePath = path.join(projectsDir, file)
        const fileContent = await fs.readFile(filePath, 'utf-8')
        const { data, content } = matter(fileContent)
        return {
          ...data,
          body: content,
          html: marked(content),
        }
      })
  )
  return projects
}

export async function loadEngineeringArticles() {
  const engineeringDir = path.join(CONTENT_DIR, 'engineering')
  const files = await fs.readdir(engineeringDir)
  const articles = await Promise.all(
    files
      .filter((f) => f.endsWith('.md'))
      .sort()
      .map(async (file) => {
        const filePath = path.join(engineeringDir, file)
        const fileContent = await fs.readFile(filePath, 'utf-8')
        const { data, content } = matter(fileContent)
        return {
          ...data,
          body: content,
          html: marked(content),
        }
      })
  )
  return articles
}

export async function loadContent() {
  const [projects, engineering] = await Promise.all([
    loadProjects(),
    loadEngineeringArticles(),
  ])
  return { projects, engineering }
}
