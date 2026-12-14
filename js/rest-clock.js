// Reloj de descanso: mide tiempo transcurrido, no cantidad de ticks.
// now se inyecta para pruebas; la interfaz usa Date.now para soportar suspensión.
export function createRestClock(seconds, now = Date.now) {
  let remaining = Math.max(0, Math.min(600, Math.round(Number(seconds) || 0))) * 1000;
  let deadline = now() + remaining;
  let paused = false;
  const ms = () => paused ? remaining : Math.max(0, deadline - now());
  return {
    seconds: () => Math.ceil(ms() / 1000),
    isPaused: () => paused,
    pause() {
      if (!paused) { remaining = ms(); paused = true; }
    },
    resume() {
      if (paused) { deadline = now() + remaining; paused = false; }
    },
    add(seconds) {
      if (!Number.isFinite(seconds)) return;
      const next = Math.max(0, Math.min(600000, ms() + seconds * 1000));
      if (paused) remaining = next;
      else deadline = now() + next;
    },
  };
}
