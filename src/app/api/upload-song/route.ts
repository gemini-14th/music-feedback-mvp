import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { randomUUID } from 'crypto'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

export async function POST(req: Request) {
  const formData = await req.formData()
  const file = formData.get('audio') as File
  const title = formData.get('title') as string
  const genre = formData.get('genre') as string

  if (!file || !title || !genre) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 })
  }

  // 1. Upload audio
  const filePath = `songs/${randomUUID()}-${file.name}`
  await supabase.storage.from('audio').upload(filePath, file)

  // 2. Create song
  const { data: song, error } = await supabase
    .from('songs')
    .insert({
      title,
      genre,
      audio_url: filePath
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error }, { status: 500 })
  }

  // 3. Create feedback session
  const token = randomUUID()

  await supabase.from('feedback_sessions').insert({
    song_id: song.id,
    share_token: token,
    expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
  })

  return NextResponse.json({
    song_id: song.id,
    private_link: `/listen/${token}`
  })
}
