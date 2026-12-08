/**
 * ORYN Webhook Event Delivery Service
 * Delivers versioned event payloads to user-configured Webhook endpoints with request signing,
 * retry logic, and delivery status logging.
 */

import axios from 'axios';
import * as crypto from 'crypto';

export interface WebhookPayload {
  specVersion: string;
  eventId: string;
  eventType: string;
  severity: 'info' | 'warning' | 'anomaly';
  assetReference: string;
  instrumentId: string;
  measuredMovement: {
    absoluteChange: number;
    percentageChange: number;
    direction: string;
  };
  sourceTimestamp: string;
  freshnessStatus: string;
  reportReference: string;
}

export class WebhookDeliveryService {
  /**
   * Generate HMAC signature for webhook payload authentication
   */
  static signPayload(payloadString: string, secret: string): string {
    return crypto.createHmac('sha256', secret).update(payloadString).digest('hex');
  }

  /**
   * Deliver webhook payload to subscriber endpoint with retry logic
   */
  static async deliverWebhook(
    endpointUrl: string,
    payload: WebhookPayload,
    secret: string = process.env.WEBHOOK_SECRET || 'default_secret',
    maxRetries: number = 3
  ): Promise<{ success: boolean; statusCode?: number; attempts: number; error?: string }> {
    const payloadString = JSON.stringify(payload);
    const signature = this.signPayload(payloadString, secret);

    let attempts = 0;
    let delay = 1000;

    while (attempts < maxRetries) {
      attempts++;
      try {
        const response = await axios.post(endpointUrl, payloadString, {
          headers: {
            'Content-Type': 'application/json',
            'X-ORYN-Signature': signature,
            'X-ORYN-Event-ID': payload.eventId,
            'X-ORYN-Version': payload.specVersion
          },
          timeout: 5000
        });

        if (response.status >= 200 && response.status < 300) {
          return { success: true, statusCode: response.status, attempts };
        }
      } catch (error: any) {
        console.warn(`Webhook delivery attempt ${attempts} failed for ${endpointUrl}:`, error.message);
        if (attempts >= maxRetries) {
          return { success: false, statusCode: error.response?.status, attempts, error: error.message };
        }
        // Exponential backoff
        await new Promise((resolve) => setTimeout(resolve, delay));
        delay *= 2;
      }
    }

    return { success: false, attempts, error: 'Max retries exceeded' };
  }
}
