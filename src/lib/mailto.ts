/** Hands the message to the visitor's email app (kept separate so tests can replace it). */
export function openMailto(url: string): void {
  window.location.href = url
}
