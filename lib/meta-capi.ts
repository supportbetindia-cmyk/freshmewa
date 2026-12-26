import "server-only";
import { createHash } from "node:crypto";
import { cookies, headers } from "next/headers";
import { after } from "next/server";
import { siteUrl } from "./content";

type ServerEvent = {
  name: string;
  id: string;
  data?: Record<string, unknown>;
  email?: string;
  /** 10-digit Indian mobile number. */
  phone?: string;
};

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

/**
 * Sends an event to Meta's Conversions API once the response has gone out. Never throws, so tracking can't break an order.
 * Outside production it only sends when META_TEST_EVENT_CODE is set, so local work doesn't reach the ad account.
 */
export async function sendToMeta({ name, id, data, email, phone }: ServerEvent) {
  try {
    const { META_PIXEL_ID: pixelId, META_ACCESS_TOKEN: token, META_GRAPH_API_VERSION: version = "v25.0", META_TEST_EVENT_CODE: testCode } = process.env;
    if (!pixelId || !token) return;
    if (process.env.NODE_ENV !== "production" && !testCode) return;

    const [h, c] = await Promise.all([headers(), cookies()]);
    const body = JSON.stringify({
      data: [
        {
          event_name: name,
          event_time: Math.floor(Date.now() / 1000),
          event_id: id,
          action_source: "website",
          event_source_url: h.get("referer") ?? siteUrl,
          user_data: {
            em: email ? [sha256(email.trim().toLowerCase())] : undefined,
            ph: phone ? [sha256(`91${phone.trim()}`)] : undefined,
            client_ip_address: h.get("x-forwarded-for")?.split(",")[0].trim(),
            client_user_agent: h.get("user-agent") ?? undefined,
            fbp: c.get("_fbp")?.value,
            fbc: c.get("_fbc")?.value,
          },
          custom_data: data,
        },
      ],
      access_token: token,
      test_event_code: testCode || undefined,
    });

    after(async () => {
      try {
        const res = await fetch(`https://graph.facebook.com/${version}/${pixelId}/events`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body,
          signal: AbortSignal.timeout(5000),
        });
        if (!res.ok) console.error("meta capi rejected", name, res.status, await res.text());
      } catch (err) {
        console.error("meta capi failed", name, err);
      }
    });
  } catch (err) {
    console.error("meta capi failed", name, err);
  }
}
