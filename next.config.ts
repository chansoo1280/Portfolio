import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  // GitHub Pages: engineering.html과 engineering/ 폴더가 겹치지 않도록 폴더/index.html 형태로 출력
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: '/Portfolio',
  assetPrefix: '/Portfolio/',
}

export default nextConfig