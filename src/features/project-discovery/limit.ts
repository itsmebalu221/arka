// Best effort per warm instance. Keep the provider's distributed limit as well.
const attempts = new Map<string, { count: number; until: number }>();
export function allowEnquiry(client: string, now = Date.now()) {
  const current = attempts.get(client);
  if (current && current.until > now) return ++current.count <= 5;
  if (attempts.size >= 2048) {
    for (const [key, entry] of attempts) if (entry.until <= now) attempts.delete(key);
    if (attempts.size >= 2048) return false;
  }
  attempts.set(client, { count: 1, until: now + 60_000 });
  return true;
}
