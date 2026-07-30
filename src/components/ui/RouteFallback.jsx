/**
 * Shown only while a lazily-loaded route chunk is in flight (the admin area).
 * Deliberately quiet: a spinner that appears for 80ms reads as a glitch, so this
 * fades in rather than flashing.
 */
export default function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen items-center justify-center"
      style={{ animation: 'route-fallback-in 400ms ease-out both' }}
    >
      <span className="sr-only">Loading</span>
      <div className="flex items-center gap-3">
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-30 [animation:route-pulse_1.2s_ease-in-out_infinite]" />
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-30 [animation:route-pulse_1.2s_ease-in-out_0.15s_infinite]" />
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-30 [animation:route-pulse_1.2s_ease-in-out_0.3s_infinite]" />
      </div>
    </div>
  );
}
