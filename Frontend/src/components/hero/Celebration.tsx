export default function Celebration() {
  return (
    <div className="absolute inset-0 z-50 pointer-events-none">
      <div className="celebration-container">
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className="celebration-item">
            🎉
          </div>
        ))}
      </div>
    </div>
  );
}
