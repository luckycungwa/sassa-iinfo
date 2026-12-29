import { ADSENSE_PUBLISHER_ID } from "@/lib/site";

const configuredId = ADSENSE_PUBLISHER_ID;

function normalizePublisherId(id: string): string {
  const base = id.replace(/^ca-/, "");
  return base.startsWith("pub-") ? base : base ? `pub-${base}` : "";
}

export function GET() {
  const publisherId = normalizePublisherId(configuredId);
  const body = publisherId
    ? `google.com, ${publisherId}, DIRECT, f08c47fec0942fa0\n`
    : "";

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
