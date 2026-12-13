import { briefSchema } from "@/features/project-discovery/brief-schema";

import { allowEnquiry } from "@/features/project-discovery/limit";

const formEndpoint = "https://formspree.io/f/xqpbekqy";
const maxBodyBytes = 16_384;

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  const host = request.headers.get("host") ?? new URL(request.url).host;
  if (fetchSite === "cross-site" || (origin && fetchSite !== "same-origin" && (!URL.canParse(origin) || new URL(origin).host !== host))) {
    return Response.json({ message: "Please submit the enquiry from the ARKA website." }, { status: 403 });
  }
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ message: "Send the enquiry as JSON." }, { status: 415 });
  }

  const reader = request.body?.getReader();
  const decoder = new TextDecoder();
  let body = "";
  let bytes = 0;
  let input: unknown;
  try {
    if (reader) {
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        bytes += value.byteLength;
        if (bytes > maxBodyBytes) {
          await reader.cancel();
          return Response.json({ message: "Your enquiry is too long. Please shorten the project description." }, { status: 413 });
        }
        body += decoder.decode(value, { stream: true });
      }
      body += decoder.decode();
    }
    input = JSON.parse(body);
  } catch {
    return Response.json({ message: "The enquiry could not be read. Please try again." }, { status: 400 });
  }

  const parsed = briefSchema.safeParse(input);
  if (!parsed.success) {
    return Response.json({ message: "Please review your project and contact details." }, { status: 422 });
  }
  const honeypot = (input as { _gotcha?: unknown })._gotcha;
  if (honeypot) return Response.json({ message: "The enquiry could not be accepted." }, { status: 400 });

  const client = process.env.VERCEL === "1" && request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim();
  if (client && !allowEnquiry(client)) {
    return Response.json({ message: "Please wait a minute before sending another enquiry." },
      { status: 429, headers: { "Retry-After": "60" } });
  }

  try {
    const response = await fetch(formEndpoint, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ ...parsed.data, _subject: "New ARKA project enquiry" }),
      signal: AbortSignal.timeout(10_000),
      redirect: "error",
      cache: "no-store",
    });
    if (response.status === 429) {
      return Response.json({ message: "The form is receiving too many requests. Please wait a moment before trying again." }, { status: 429 });
    }
    if (response.ok && response.headers.get("content-type")?.includes("application/json")) {
      return Response.json({ ok: true });
    }
  } catch {
    return Response.json({ message: "We couldn’t confirm your enquiry. Your answers are still here." }, { status: 502 });
  }
  return Response.json({ message: "The form service couldn’t accept your enquiry. Your answers are still here." }, { status: 502 });
}
