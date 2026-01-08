export default function DashboardPage() {
  return (
    <main style={{ maxWidth: 800, padding: 40 }}>
      <h2>Feedback Summary</h2>

      <section>
        <h3>AI Summary</h3>
        <p>[AI summary will appear here]</p>
      </section>

      <section>
        <h3>Metrics</h3>
        <ul>
          <li>Replay %</li>
          <li>Avg hook rating</li>
          <li>Avg energy rating</li>
        </ul>
        <p>[Attention drop chart]</p>
      </section>

      <section>
        <h3>Raw comments</h3>
        <p>[Unfiltered list]</p>
      </section>
    </main>
  )
}
