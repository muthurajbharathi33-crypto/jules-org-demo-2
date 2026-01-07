export function consume(event: any) {
  return event.total * 0.1; // ❌ silent contract bug
}
