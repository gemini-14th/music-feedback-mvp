'use client'

import { useState } from 'react'

export default function UploadPage() {
  const [title, setTitle] = useState('')
  const [genre, setGenre] = useState('')
  const [file, setFile] = useState<File | null>(null)

  return (
    <main style={{ maxWidth: 640, padding: 40 }}>
      <h2>This song will not be public.</h2>

      <label>
        Song title
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>

      <label>
        Genre
        <input
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />
      </label>

      <label>
        Audio file
        <input
          type="file"
          accept="audio/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
      </label>

      <button disabled>Create private listening link</button>
    </main>
  )
}
