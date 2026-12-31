'use client'

import Script from 'next/script'

export function InstagramEmbedScript() {
  return (
    <Script
      src="https://www.instagram.com/embed.js"
      strategy="lazyOnload"
      onReady={() => {
        const instagram = window as Window & { instgrm?: { Embeds: { process: () => void } } }
        instagram.instgrm?.Embeds.process()
      }}
    />
  )
}
