export default function ListenPage() {
  return (
    <main style={{ maxWidth: 640, padding: 40 }}>
      <p>
        You’re listening to an unreleased track.
        Please listen fully and answer honestly.
      </p>

      <div style={{ margin: '20px 0' }}>
        [Audio Player Placeholder]
      </div>

      <div>
        <p>Would you listen to this again?</p>
        <button>Yes</button>
        <button>No</button>

        <p>Hook strength (1–5)</p>

        <p>Overall energy (1–5)</p>

        <p>When did your attention drop? (optional)</p>

        <textarea placeholder="Optional comment" />
      </div>

      <button>Submit feedback</button>
    </main>
  )
}
