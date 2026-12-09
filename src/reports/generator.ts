/**
 * ORYN Report & Insight Generator
 * Generates shareable analytical reports with CoinGecko attribution, calculation summaries,
 * and canonical hashing for off-chain retention (24-hour policy).
 */

import * as crypto from 'crypto';
import * as fs from 'fs';
import * as path from 'path';
import { CoinGeckoConnector } from '../connectors/coingecko';

export interface EvaluationReport {
  reportId: string;
  timestamp: string;
  caseId: string;
  summary: string;
  analysisData: any;
  dataAttribution: string;
  expiresAt: string;
}

export class ReportGenerator {
  private static storagePath = process.env.REPORT_STORAGE_PATH || (process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME ? "/tmp/data/reports" : "./data/reports");

  /**
   * Ensure storage directory exists
   */
  private static ensureStorage() {
    if (!fs.existsSync(this.storagePath)) {
      fs.mkdirSync(this.storagePath, { recursive: true });
    }
  }

  /**
   * Generate canonical JSON string representation for consistent hashing
   */
  static canonicalize(report: Omit<EvaluationReport, 'reportId'>): string {
    // Sort keys recursively for deterministic hash generation
    const ordered = Object.keys(report)
      .sort()
      .reduce((obj: any, key: string) => {
        obj[key] = (report as any)[key];
        return obj;
      }, {});
    return JSON.stringify(ordered);
  }

  /**
   * Calculate SHA-256 hash of report content
   */
  static calculateHash(reportContent: string): string {
    return crypto.createHash('sha256').update(reportContent).digest('hex');
  }

  /**
   * Create, persist off-chain (24-hour expiry), and return evaluation report with content hash
   */
  static createReport(caseId: string, summary: string, analysisData: any): { report: EvaluationReport; reportHash: string } {
    this.ensureStorage();

    const reportId = `oryn-eval-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
    const timestamp = new Date().toISOString();
    const expiryDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(); // 24 hours retention

    const report: EvaluationReport = {
      reportId,
      timestamp,
      caseId,
      summary,
      analysisData,
      dataAttribution: new CoinGeckoConnector().getAttributionNotice(),
      expiresAt: expiryDate
    };

    const canonicalString = this.canonicalize(report);
    const reportHash = this.calculateHash(canonicalString);

    // Save off-chain
    const filePath = path.join(this.storagePath, `${reportId}.json`);
    fs.writeFileSync(filePath, JSON.stringify({ report, reportHash }, null, 2), 'utf-8');

    return { report, reportHash };
  }

  /**
   * Retrieve report by ID if within 24-hour retention window
   */
  static getReport(reportId: string): EvaluationReport | null {
    try {
      const filePath = path.join(this.storagePath, `${reportId}.json`);
      if (!fs.existsSync(filePath)) return null;

      const fileData = fs.readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(fileData);
      const report: EvaluationReport = parsed.report;

      // Check expiry
      if (new Date() > new Date(report.expiresAt)) {
        // Expired off-chain report
        return null;
      }

      return report;
    } catch (error) {
      console.error(`Error reading report ${reportId}:`, error);
      return null;
    }
  }
}
