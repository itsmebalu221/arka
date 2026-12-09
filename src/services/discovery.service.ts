import type { Brief } from "@/features/project-discovery/brief-schema";

export async function submitEnquiry(brief: Brief, honeypot: string) {
  const response = await fetch("/api/enquiries", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...brief, _gotcha: honeypot }),
    signal: AbortSignal.timeout(14_000),
  });
  const result: { ok?: boolean; message?: string } = await response.json();
  return response.ok && result.ok === true
    ? { ok: true as const }
    : { ok: false as const, message: result.message || "We couldn’t confirm your enquiry. Your answers are still here." };
}
