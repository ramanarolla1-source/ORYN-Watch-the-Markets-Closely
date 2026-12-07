import { createHmac, randomUUID } from "node:crypto";

export async function deliverWebhook(report, config, fetchImpl = fetch) {
  if (!config.webhookUrl) return { status: "skipped", reason: "ORYN_WEBHOOK_URL is not configured" };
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
  const signature = createHmac("sha256", config.webhookSecret)
    .update(`${timestamp}.${body}`).digest("hex");

  const response = await fetchImpl(target, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "user-agent": "ORYN-Webhook/0.1",
      "x-oryn-delivery-id": payload.deliveryId,
      "x-oryn-timestamp": timestamp,
      "x-oryn-signature": `sha256=${signature}`
    },
    body,
    signal: AbortSignal.timeout(10_000)
  });
  return {
    status: response.ok ? "delivered" : "failed",
    httpStatus: response.status,
    deliveryId: payload.deliveryId,
    attemptedAt: new Date().toISOString()
  };
}
