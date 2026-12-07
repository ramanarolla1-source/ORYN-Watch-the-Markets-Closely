import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export function signWebhookBody(timestamp, body, secret) {
  return createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");
}

export function verifyWebhookSignature({ timestamp, body, signature, secret, toleranceSeconds = 300, now = Date.now() }) {
  if (!timestamp || body === undefined || !signature || !secret) return false;
  const seconds = Number(timestamp);
  if (!Number.isInteger(seconds) || Math.abs(Math.floor(now / 1000) - seconds) > toleranceSeconds) return false;
  const supplied = String(signature).replace(/^sha256=/, "");
  if (!/^[a-f0-9]{64}$/i.test(supplied)) return false;
  const expected = signWebhookBody(String(timestamp), body, secret);
  return timingSafeEqual(Buffer.from(supplied, "hex"), Buffer.from(expected, "hex"));
}

export async function deliverWebhook(report, config, fetchImpl = fetch, options = {}) {
  if (!config.webhookUrl) return { status: "skipped", reason: "ORYN_WEBHOOK_URL is not configured", attemptCount: 0 };
  const target = new URL(config.webhookUrl);
  if (target.protocol !== "https:") throw new Error("Webhook destination must use HTTPS");
  if (!config.webhookSecret) throw new Error("ORYN_WEBHOOK_SECRET is required when a webhook URL is configured");

  const payload = {
    schemaVersion: "1.0",
    deliveryId: randomUUID(),
    event: report.event,
    reportId: report.reportId,
    asset: report.asset,
    period: report.period,
    summary: report.summary,
    source: report.source,
    attribution: report.attribution,
    report
  };
  const body = JSON.stringify(payload);
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const signature = signWebhookBody(timestamp, body, config.webhookSecret);
  const maxAttempts = Math.max(1, Math.min(Number(options.maxAttempts ?? 3), 5));
  const wait = options.sleep ?? sleep;
  let result;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await fetchImpl(target, {
        method: "POST",
        redirect: "manual",
        headers: {
          "content-type": "application/json",
          "user-agent": "ORYN-Webhook/0.2",
          "x-oryn-delivery-id": payload.deliveryId,
          "x-oryn-timestamp": timestamp,
          "x-oryn-signature": `sha256=${signature}`
        },
        body,
        signal: AbortSignal.timeout(10_000)
      });
      result = {
        status: response.ok ? "delivered" : "failed",
        httpStatus: response.status,
        deliveryId: payload.deliveryId,
        attemptCount: attempt,
        attemptedAt: new Date().toISOString()
      };
      if (response.ok || (response.status < 500 && ![408, 425, 429].includes(response.status))) return result;
    } catch (error) {
      result = {
        status: "failed",
        deliveryId: payload.deliveryId,
        attemptCount: attempt,
        error: error.message || "Webhook network error",
        attemptedAt: new Date().toISOString()
      };
    }
    if (attempt < maxAttempts) await wait(Math.min(500 * (2 ** (attempt - 1)), 4_000));
  }
  return result;
}
