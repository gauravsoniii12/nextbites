export default function LoadingRecipe() {
  return (
    <main className="container">
      <div className="status-card" role="status" aria-live="polite">
        <p className="status-title">Loading recipe…</p>
        <p className="status-text">Gathering ingredients and steps.</p>
      </div>
    </main>
  );
}