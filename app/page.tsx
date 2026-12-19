import { loadContent } from '../content/data-loader'
import type { ContentData } from '../content/data-loader'
import HomeClient from './_home-client'
import { EXPERIENCE } from '../content/resume'

export default async function Home() {
  const { projects, engineering }: ContentData = await loadContent()

  return (
    <HomeClient
      projects={projects}
      engineeringArticles={engineering}
      experience={EXPERIENCE}
    />
  )
}
