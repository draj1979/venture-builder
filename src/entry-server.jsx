import React from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'

// Used only by scripts/prerender.mjs at build time: the page's HTML and its <head> tags.
export function render(url) {
  const helmetContext = {}
  const html = renderToString(
    <React.StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </HelmetProvider>
    </React.StrictMode>,
  )
  const { helmet } = helmetContext
  const head = [helmet.title, helmet.meta, helmet.link].map((t) => t.toString()).join('\n  ')
  return { html, head }
}
