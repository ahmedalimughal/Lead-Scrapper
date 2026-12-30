'use client'

import { useState, useSyncExternalStore } from 'react'

const never = () => () => {}

export function DownloadButton({ href, size, version }: { href: string; size: string; version: string }) {
  const [started, setStarted] = useState(false)
  const windows = useSyncExternalStore(never, () => /Windows/.test(navigator.userAgent), () => true)
  return (
    <div className="download">
      <a className="button" href={href} download onClick={() => setStarted(true)}>
        Download for Windows
      </a>
      <p className="download-note" role="status">
        {started ? (
          <>
            Download started. <a href="#install">See how to open it</a>
          </>
        ) : windows ? (
          `Version ${version}, ${size}, for 64-bit Windows 10 and 11`
        ) : (
          `This is a Windows app. Open this page on a Windows PC to install it (${size}).`
        )}
      </p>
    </div>
  )
}
