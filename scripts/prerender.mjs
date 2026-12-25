// After `vite build` and the server build, writes one HTML file per route into dist/ with the page's
// content and its own <head> tags already in it. Without this the site is an empty <div id="root">
// until JavaScript runs, which search engines, link previews and other crawlers do not do.
// Vercel serves a real file before it applies the catch-all rewrite in vercel.json, so /about gets
// dist/about/index.html and any unknown address still falls back to dist/index.html.
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const ROUTES = ['/', '/solutions', '/how-it-works', '/affiliates', '/about', '/contact', '/privacy'] // keep in step with src/App.jsx

const { render } = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')))
const template = await readFile(join(dist, 'index.html'), 'utf8')

// The pages set their own title, description, canonical and share tags, so the generic ones in
// index.html would be duplicates.
const generic = [
  /<title>[\s\S]*?<\/title>\s*/i,
  /<meta\s+name=["'](?:title|description)["'][\s\S]*?\/?>\s*/gi,
  /<link\s+rel=["']canonical["'][^>]*>\s*/gi,
  /<meta\s+(?:property|name)=["'](?:og|twitter):[\s\S]*?\/?>\s*/gi,
]
const base = generic.reduce((html, re) => html.replace(re, ''), template)
if (!base.includes('<div id="root"></div>')) throw new Error('prerender: no empty root in dist/index.html')

for (const route of ROUTES) {
  const { html, head } = render(route)
  if (html.length < 500) throw new Error(`prerender: ${route} produced almost no HTML`)
  const page = base
    .replace('</head>', `  ${head}\n</head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`)
  const file = route === '/' ? join(dist, 'index.html') : join(dist, route, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page)
  console.log(`prerendered ${route} (${(page.length / 1024).toFixed(0)} KB)`)
}
await rm(join(root, 'dist-ssr'), { recursive: true, force: true })
