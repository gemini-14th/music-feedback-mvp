'use client'

import { useState } from 'react'

export default function UploadPage() {
  const [title, setTitle] = useState('')
  const [genre, setGenre] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [privateLink, setPrivateLink] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit() {
    if (!file || !title || !genre) return

    setLoading(true)

    const formData = new FormData()
    formData.append('audio', file)
    formData.append('title', title)
    formData.append('genre', genre)

    const res = await fetch('/api/upload_song', {
      method: 'POST',
      body: formData
    })

    const data = await res.json()
    setPrivateLink(data.private_link)
    setLoading(false)
  }

  return (
    <main style={{ maxWidth: 640, padding: 40 }}>
      <h2>This song will not be public.</h2>

      {!privateLink ? (
        <>
          <input
            placeholder="Song title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            placeholder="Genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          />

          <input
            type="file"
            accept="audio/mp3,audio/wav"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />

          <button onClick={handleSubmit} disabled={loading}>
            {loading ? 'Uploading…' : 'Create private listening link'}
          </button>
        </>
      ) : (
        <>
          <p>Share this private link with listeners:</p>
          <code>{privateLink}</code>
        </>
      )}
    </main>
  )
}
