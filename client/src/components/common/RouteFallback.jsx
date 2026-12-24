export function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[70svh] items-center justify-center bg-ivory text-charcoal"
    >
      <div className="flex flex-col items-center gap-4">
        <span className="h-px w-10 bg-gold" aria-hidden="true" />
        <p className="editorial-eyebrow text-charcoal/56">Loading Atelier View</p>
      </div>
    </div>
  );
}
