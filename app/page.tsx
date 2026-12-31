import { loadContent } from '../content/data-loader'
import HomeClient from './_home-client'
import { EXPERIENCE } from '../content/resume'

export default async function Home() {
  const { projects, engineering } = await loadContent()
  // Keep detail-only Markdown, rendered HTML, headings and diagrams on the server.
  const projectSummaries = projects.map(({ slug, title, desc, status, year, tech, preview, image, links }) =>
    ({ slug, title, desc, status, year, tech, preview, image, links }))
  const articleSummaries = engineering.slice(0, 3).map(({ slug, category, title, desc, readTime }) =>
    ({ slug, category, title, desc, readTime }))

  return (
    <HomeClient
      projects={projectSummaries}
      engineeringArticles={articleSummaries}
      experience={EXPERIENCE}
    />
  )
}
