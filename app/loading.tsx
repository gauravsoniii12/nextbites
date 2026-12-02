export default function Loading() {
  return (
    <main className="container">
      <div className="status-card" role="status" aria-live="polite">
        <p className="status-title">Loading NextBites…</p>
        <p className="status-text">Warming up the kitchen for you.</p>
      </div>
    </main>
  );
}