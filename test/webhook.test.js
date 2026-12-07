import test from "node:test";
import assert from "node:assert/strict";
import { deliverWebhook, signWebhookBody, verifyWebhookSignature } from "../src/webhook.js";

const report = {
  reportId: "oryn_test_1",
  event: { type: "sharp_decline" },
  asset: { key: "nvdax" },
  period: { from: "2026-12-01T00:00:00.000Z", to: "2026-12-02T00:00:00.000Z" },
  summary: { changePercent: -4 },
  source: "test",
  attribution: "test"
};
const config = { webhookUrl: "https://receiver.example/hook", webhookSecret: "test-secret" };

test("signs and verifies an unchanged webhook body", () => {
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const body = JSON.stringify({ hello: "oryn" });
  const signature = signWebhookBody(timestamp, body, config.webhookSecret);
  assert.equal(verifyWebhookSignature({ timestamp, body, signature: `sha256=${signature}`, secret: config.webhookSecret }), true);
  assert.equal(verifyWebhookSignature({ timestamp, body: body + " ", signature, secret: config.webhookSecret }), false);
});

test("rejects stale webhook signatures", () => {
  const timestamp = "100";
  const body = "{}";
  const signature = signWebhookBody(timestamp, body, config.webhookSecret);
  assert.equal(verifyWebhookSignature({ timestamp, body, signature, secret: config.webhookSecret }), false);
});

test("delivers successfully on the first attempt", async () => {
  let calls = 0;
  const result = await deliverWebhook(report, config, async (_url, request) => {
    calls++;
    assert.equal(request.method, "POST");
    assert.equal(request.redirect, "manual");
    return { ok: true, status: 200 };
  });
  assert.equal(result.status, "delivered");
  assert.equal(result.attemptCount, 1);
  assert.equal(calls, 1);
});

test("retries a transient server error and records the successful attempt", async () => {
  let calls = 0;
  const result = await deliverWebhook(report, config, async () => {
    calls++;
    return calls === 1 ? { ok: false, status: 503 } : { ok: true, status: 204 };
  }, { sleep: async () => {} });
  assert.equal(result.status, "delivered");
  assert.equal(result.attemptCount, 2);
  assert.equal(calls, 2);
});

test("does not retry a permanent client error", async () => {
  let calls = 0;
  const result = await deliverWebhook(report, config, async () => {
    calls++;
    return { ok: false, status: 400 };
  }, { sleep: async () => {} });
  assert.equal(result.status, "failed");
  assert.equal(result.attemptCount, 1);
  assert.equal(calls, 1);
});

test("requires HTTPS webhook destinations", async () => {
  await assert.rejects(
    deliverWebhook(report, { ...config, webhookUrl: "http://receiver.example/hook" }),
    /must use HTTPS/
  );
});
