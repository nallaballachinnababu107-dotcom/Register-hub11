import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import nodemailer from 'nodemailer';
import fs from 'fs';
import path from 'path';

const OWNER_EMAIL_DEFAULT = 'incometaxserviceshyd@gmail.com';
const ALLOWED_ADMIN_EMAILS = new Set([
  'incometaxserviceshyd@gmail.com',
  'nallaballachinnababu107@gmail.com',
]);

// Load Firebase web config for server-side ID token verification (no IAM required)
let firebaseApiKey = '';
try {
  const cfgPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
  if (fs.existsSync(cfgPath)) {
    const parsed = JSON.parse(fs.readFileSync(cfgPath, 'utf-8'));
    if (typeof parsed.apiKey === 'string') {
      firebaseApiKey = parsed.apiKey;
    }
  }
} catch (err) {
  console.error('Could not load firebase-applet-config.json:', err);
}

// Lightweight in-memory rate limiter for public notification routes
const rateBuckets = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(key: string, maxRequests = 12, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const entry = rateBuckets.get(key);
  if (!entry || now > entry.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= maxRequests) return false;
  entry.count += 1;
  return true;
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') return forwarded.split(',')[0].trim();
  return req.socket.remoteAddress || 'unknown';
}

function cleanText(value: unknown, maxLen: number, fallback = ''): string {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim().slice(0, maxLen);
  return trimmed || fallback;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getRecipientEmail(): string {
  return cleanText(process.env.OWNER_NOTIFICATION_EMAIL, 160, OWNER_EMAIL_DEFAULT);
}

function getAppBaseUrl(req: Request): string {
  if (process.env.APP_URL && process.env.APP_URL.startsWith('http')) {
    return process.env.APP_URL.replace(/\/$/, '');
  }
  const proto =
    typeof req.headers['x-forwarded-proto'] === 'string'
      ? req.headers['x-forwarded-proto'].split(',')[0].trim()
      : req.protocol || 'https';
  const host =
    typeof req.headers['x-forwarded-host'] === 'string'
      ? req.headers['x-forwarded-host'].split(',')[0].trim()
      : req.headers.host || 'localhost:3000';
  return `${proto}://${host}`;
}

async function sendEmailViaSmtp(params: {
  subject: string;
  text: string;
  html: string;
  replyTo?: string;
}): Promise<{ sent: boolean; reason?: 'smtp_not_configured' | 'send_failed' }> {
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  if (!user || !pass) {
    return { sent: false, reason: 'smtp_not_configured' };
  }

  const host = process.env.SMTP_HOST?.trim() || 'smtp.gmail.com';
  const port = Number(process.env.SMTP_PORT || 587);
  const to = getRecipientEmail();

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"Register Hub Website" <${user}>`,
      to,
      replyTo: params.replyTo && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(params.replyTo)
        ? params.replyTo
        : undefined,
      subject: params.subject,
      text: params.text,
      html: params.html,
    });

    return { sent: true };
  } catch (err) {
    console.error('SMTP sendMail failed:', err instanceof Error ? err.message : err);
    return { sent: false, reason: 'send_failed' };
  }
}

async function verifyOwnerBearerToken(req: Request): Promise<{ ok: true; email: string } | { ok: false; status: number; error: string }> {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return { ok: false, status: 401, error: 'Missing owner sign-in token.' };
  }
  const idToken = authHeader.slice(7).trim();
  if (!idToken || !firebaseApiKey) {
    return { ok: false, status: 401, error: 'Unable to verify sign-in token.' };
  }

  try {
    const resp = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      }
    );
    if (!resp.ok) {
      return { ok: false, status: 401, error: 'Invalid or expired sign-in token.' };
    }
    const data = (await resp.json()) as {
      users?: Array<{ email?: string; emailVerified?: boolean }>;
    };
    const user = data.users?.[0];
    const email = (user?.email || '').toLowerCase();
    if (!user?.emailVerified || !ALLOWED_ADMIN_EMAILS.has(email)) {
      return { ok: false, status: 403, error: 'Only verified Register Hub owner accounts may send full reports.' };
    }
    return { ok: true, email };
  } catch (err) {
    console.error('Token verification error:', err);
    return { ok: false, status: 500, error: 'Authentication verification failed.' };
  }
}

function buildKeyValueTableHtml(rows: Array<[string, string]>): string {
  return rows
    .map(
      ([label, val]) =>
        `<tr>
          <td style="padding:8px 12px;border:1px solid #e2e8f0;background:#f8fafc;font-weight:700;color:#17365D;width:36%;">${escapeHtml(label)}</td>
          <td style="padding:8px 12px;border:1px solid #e2e8f0;color:#1e293b;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join('');
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '512kb' }));

  const PORT = process.env.PORT || 3000;

  // Health/status check for owner email delivery configuration (no secrets leaked)
  app.get('/api/mail-status', (_req: Request, res: Response) => {
    const smtpConfigured = Boolean(process.env.SMTP_USER?.trim() && process.env.SMTP_PASS?.trim());
    return res.json({
      recipientEmail: getRecipientEmail(),
      smtpConfigured,
    });
  });

  // 1. New customer enquiry + initial application tracking record -> incometaxserviceshyd@gmail.com
  app.post('/api/enquiry', async (req: Request, res: Response) => {
    try {
      if (!checkRateLimit(`enquiry:${getClientIp(req)}`, 15)) {
        return res.status(429).json({ success: false, error: 'Too many requests. Please wait a few minutes.' });
      }

      const body = req.body || {};
      const referenceNumber = cleanText(body.referenceNumber, 32);
      const customerName = cleanText(body.customerName, 120);
      const mobileNumber = cleanText(body.mobileNumber, 15);
      const email = cleanText(body.email, 160);
      const serviceCategory = cleanText(body.serviceCategory, 120, 'General Service');
      const selectedService = cleanText(body.selectedService, 160, 'Consultation');
      const businessName = cleanText(body.businessName, 160, 'N/A');
      const city = cleanText(body.city, 80, 'Hyderabad');
      const message = cleanText(body.message, 1000, 'No message provided');
      const status = cleanText(body.status, 40, 'New');
      const applicationStatus = cleanText(body.applicationStatus, 60, 'Enquiry Received');
      const source = cleanText(body.source, 60, 'Website Enquiry Form');
      const submittedAt = cleanText(body.createdAt, 40, new Date().toISOString());

      if (!/^RH-\d{4}-\d{4,6}$/.test(referenceNumber) || !customerName || !/^[6-9]\d{9}$/.test(mobileNumber)) {
        return res.status(400).json({ success: false, error: 'Invalid enquiry details provided.' });
      }

      const recipientEmail = getRecipientEmail();
      const trackingUrl = `${getAppBaseUrl(req)}/track`;

      const rows: Array<[string, string]> = [
        ['Reference / Tracking ID', referenceNumber],
        ['Customer Name', customerName],
        ['Mobile / WhatsApp', mobileNumber],
        ['Customer Email', email || 'Not provided'],
        ['Service Category', serviceCategory],
        ['Selected Service', selectedService],
        ['Business Name', businessName],
        ['City / Location', city],
        ['Message / Requirements', message],
        ['Enquiry Status', status],
        ['Application Tracking Status', applicationStatus],
        ['Submitted From', source],
        ['Submitted At', submittedAt],
        ['Track Page URL', trackingUrl],
      ];

      const subject = `[Register Hub] New Enquiry ${referenceNumber} - ${customerName} (${serviceCategory})`;
      const text = [
        'NEW CUSTOMER ENQUIRY & APPLICATION TRACKING DETAILS',
        '===================================================',
        ...rows.map(([k, v]) => `${k}: ${v}`),
      ].join('\n');

      const html = `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;">
          <div style="background:#17365D;color:#ffffff;padding:18px 22px;">
            <h2 style="margin:0;font-size:20px;">REGISTER HUB — New Customer Enquiry</h2>
            <p style="margin:4px 0 0;color:#fcd34d;font-size:13px;">Tracking ID: ${escapeHtml(referenceNumber)}</p>
          </div>
          <div style="padding:18px 22px;background:#ffffff;">
            <table style="width:100%;border-collapse:collapse;font-size:13px;">
              ${buildKeyValueTableHtml(rows)}
            </table>
          </div>
        </div>
      `;

      const mailResult = await sendEmailViaSmtp({ subject, text, html, replyTo: email });
      console.log(`ENQUIRY ${referenceNumber} -> ${recipientEmail} (emailSent=${mailResult.sent})`);

      return res.json({
        success: true,
        emailSent: mailResult.sent,
        reason: mailResult.reason,
        recipientEmail,
        referenceNumber,
      });
    } catch (err) {
      console.error('Error processing /api/enquiry:', err);
      return res.status(500).json({ success: false, error: 'Failed to process enquiry notification.' });
    }
  });

  // 2. Customer Application Tracking Status Update Request -> incometaxserviceshyd@gmail.com
  app.post('/api/status-request', async (req: Request, res: Response) => {
    try {
      if (!checkRateLimit(`status:${getClientIp(req)}`, 15)) {
        return res.status(429).json({ success: false, error: 'Too many requests. Please wait a few minutes.' });
      }

      const body = req.body || {};
      const referenceNumber = cleanText(body.referenceNumber, 32, 'Not provided');
      const customerName = cleanText(body.customerName, 120, 'Not provided');
      const mobileNumber = cleanText(body.mobileNumber, 15, 'Not provided');
      const email = cleanText(body.email, 160, '');
      const currentStatus = cleanText(body.currentStatus, 80, 'Requested / Lookup');
      const serviceName = cleanText(body.serviceName, 200, 'Not specified');
      const note = cleanText(body.message, 1000, 'Customer requested full application status update.');

      if (mobileNumber === 'Not provided' && !email && referenceNumber === 'Not provided') {
        return res.status(400).json({ success: false, error: 'Please provide your reference number, mobile number, or email.' });
      }

      const recipientEmail = getRecipientEmail();
      const rows: Array<[string, string]> = [
        ['Reference / Application ID', referenceNumber],
        ['Current Recorded Status', currentStatus],
        ['Service Name', serviceName],
        ['Customer Name', customerName],
        ['Mobile / WhatsApp', mobileNumber],
        ['Customer Email', email || 'Not provided'],
        ['Customer Message', note],
        ['Requested At', new Date().toISOString()],
      ];

      const subject = `[Register Hub] Tracking Status Request - ${referenceNumber}`;
      const text = [
        'APPLICATION STATUS UPDATE REQUEST',
        '=================================',
        ...rows.map(([k, v]) => `${k}: ${v}`),
      ].join('\n');

      const html = `
        <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;border:1px solid #cbd5e1;border-radius:12px;overflow:hidden;">
          <div style="background:#17365D;color:#ffffff;padding:18px 22px;">
            <h2 style="margin:0;font-size:20px;">REGISTER HUB — Application Status Request</h2>
            <p style="margin:4px 0 0;color:#fcd34d;font-size:13px;">Reference: ${escapeHtml(referenceNumber)}</p>
          </div>
          <div style="padding:18px 22px;background:#ffffff;">
            <table style="width:100%;border-collapse:collapse;font-size:13px;">
              ${buildKeyValueTableHtml(rows)}
            </table>
          </div>
        </div>
      `;

      const mailResult = await sendEmailViaSmtp({ subject, text, html, replyTo: email });
      console.log(`STATUS REQUEST ${referenceNumber} -> ${recipientEmail} (emailSent=${mailResult.sent})`);

      return res.json({
        success: true,
        emailSent: mailResult.sent,
        reason: mailResult.reason,
        recipientEmail,
      });
    } catch (err) {
      console.error('Error processing /api/status-request:', err);
      return res.status(500).json({ success: false, error: 'Failed to process status request.' });
    }
  });

  // 3. Verified Owner Full Data Report -> incometaxserviceshyd@gmail.com
  app.post('/api/send-owner-report', async (req: Request, res: Response) => {
    try {
      const authResult = await verifyOwnerBearerToken(req);
      if (!authResult.ok) {
        return res.status(authResult.status).json({ success: false, error: authResult.error });
      }

      const body = req.body || {};
      const enquiries = Array.isArray(body.enquiries) ? body.enquiries.slice(0, 100) : [];
      const applications = Array.isArray(body.applications) ? body.applications.slice(0, 100) : [];
      const recipientEmail = getRecipientEmail();
      const generatedAt = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

      const enqLines = enquiries.map((e: Record<string, unknown>, idx: number) =>
        `${idx + 1}. ${cleanText(e.referenceNumber, 32, '-')} | ${cleanText(e.customerName, 120, '-')} | ${cleanText(e.mobileNumber, 15, '-')} | ${cleanText(e.email, 160, '-')} | ${cleanText(e.serviceCategory, 120, '-')} - ${cleanText(e.selectedService, 160, '-')} | ${cleanText(e.businessName, 160, '-')} | ${cleanText(e.city, 80, '-')} | Status: ${cleanText(e.status, 40, '-')} | Msg: ${cleanText(e.message, 400, '-')}`
      );

      const appLines = applications.map((a: Record<string, unknown>, idx: number) =>
        `${idx + 1}. ${cleanText(a.applicationId, 32, '-')} | ${cleanText(a.customerName, 120, '-')} | ${cleanText(a.mobileNumber, 15, '-')} | ${cleanText(a.email, 160, '-')} | ${cleanText(a.serviceName, 200, '-')} | Status: ${cleanText(a.status, 60, '-')}`
      );

      const enqRowsHtml = enquiries
        .map((e: Record<string, unknown>) => `
          <tr>
            <td style="padding:6px;border:1px solid #cbd5e1;">${escapeHtml(cleanText(e.referenceNumber, 32, '-'))}</td>
            <td style="padding:6px;border:1px solid #cbd5e1;">${escapeHtml(cleanText(e.customerName, 120, '-'))}</td>
            <td style="padding:6px;border:1px solid #cbd5e1;">${escapeHtml(cleanText(e.mobileNumber, 15, '-'))}<br/>${escapeHtml(cleanText(e.email, 160, '-'))}</td>
            <td style="padding:6px;border:1px solid #cbd5e1;">${escapeHtml(cleanText(e.serviceCategory, 120, '-'))} - ${escapeHtml(cleanText(e.selectedService, 160, '-'))}</td>
            <td style="padding:6px;border:1px solid #cbd5e1;">${escapeHtml(cleanText(e.businessName, 160, '-'))} (${escapeHtml(cleanText(e.city, 80, '-'))})</td>
            <td style="padding:6px;border:1px solid #cbd5e1;">${escapeHtml(cleanText(e.status, 40, '-'))}</td>
            <td style="padding:6px;border:1px solid #cbd5e1;">${escapeHtml(cleanText(e.message, 400, '-'))}</td>
          </tr>`)
        .join('');

      const appRowsHtml = applications
        .map((a: Record<string, unknown>) => `
          <tr>
            <td style="padding:6px;border:1px solid #cbd5e1;">${escapeHtml(cleanText(a.applicationId, 32, '-'))}</td>
            <td style="padding:6px;border:1px solid #cbd5e1;">${escapeHtml(cleanText(a.customerName, 120, '-'))}</td>
            <td style="padding:6px;border:1px solid #cbd5e1;">${escapeHtml(cleanText(a.mobileNumber, 15, '-'))}<br/>${escapeHtml(cleanText(a.email, 160, '-'))}</td>
            <td style="padding:6px;border:1px solid #cbd5e1;">${escapeHtml(cleanText(a.serviceName, 200, '-'))}</td>
            <td style="padding:6px;border:1px solid #cbd5e1;">${escapeHtml(cleanText(a.status, 60, '-'))}</td>
          </tr>`)
        .join('');

      const subject = `[Register Hub] Full Data Report (${enquiries.length} Enquiries, ${applications.length} Applications) - ${generatedAt}`;
      const text = [
        `REGISTER HUB — FULL CUSTOMER DATA REPORT`,
        `Generated By: ${authResult.email}`,
        `Generated At: ${generatedAt}`,
        '',
        `=== CUSTOMER ENQUIRIES (${enquiries.length}) ===`,
        ...(enqLines.length ? enqLines : ['No enquiries yet.']),
        '',
        `=== APPLICATION TRACKING (${applications.length}) ===`,
        ...(appLines.length ? appLines : ['No applications yet.']),
      ].join('\n');

      const html = `
        <div style="font-family:Arial,sans-serif;max-width:960px;margin:0 auto;">
          <div style="background:#17365D;color:#ffffff;padding:18px 22px;border-radius:10px 10px 0 0;">
            <h2 style="margin:0;">REGISTER HUB — Entire Customer Data Report</h2>
            <p style="margin:4px 0 0;color:#fcd34d;font-size:12px;">Generated by ${escapeHtml(authResult.email)} on ${escapeHtml(generatedAt)}</p>
          </div>
          <div style="padding:18px;border:1px solid #cbd5e1;border-top:none;background:#ffffff;">
            <h3 style="color:#17365D;margin-top:0;">Customer Enquiries (${enquiries.length})</h3>
            <table style="width:100%;border-collapse:collapse;font-size:12px;margin-bottom:24px;">
              <thead>
                <tr style="background:#f1f5f9;text-align:left;">
                  <th style="padding:6px;border:1px solid #cbd5e1;">Ref ID</th>
                  <th style="padding:6px;border:1px solid #cbd5e1;">Name</th>
                  <th style="padding:6px;border:1px solid #cbd5e1;">Contact</th>
                  <th style="padding:6px;border:1px solid #cbd5e1;">Service</th>
                  <th style="padding:6px;border:1px solid #cbd5e1;">Business / City</th>
                  <th style="padding:6px;border:1px solid #cbd5e1;">Status</th>
                  <th style="padding:6px;border:1px solid #cbd5e1;">Message</th>
                </tr>
              </thead>
              <tbody>${enqRowsHtml || '<tr><td colspan="7" style="padding:10px;">No enquiries yet.</td></tr>'}</tbody>
            </table>

            <h3 style="color:#17365D;">Application Tracking Records (${applications.length})</h3>
            <table style="width:100%;border-collapse:collapse;font-size:12px;">
              <thead>
                <tr style="background:#f1f5f9;text-align:left;">
                  <th style="padding:6px;border:1px solid #cbd5e1;">Application ID</th>
                  <th style="padding:6px;border:1px solid #cbd5e1;">Customer</th>
                  <th style="padding:6px;border:1px solid #cbd5e1;">Contact</th>
                  <th style="padding:6px;border:1px solid #cbd5e1;">Service</th>
                  <th style="padding:6px;border:1px solid #cbd5e1;">Status</th>
                </tr>
              </thead>
              <tbody>${appRowsHtml || '<tr><td colspan="5" style="padding:10px;">No applications yet.</td></tr>'}</tbody>
            </table>
          </div>
        </div>
      `;

      const mailResult = await sendEmailViaSmtp({ subject, text, html });
      console.log(`OWNER REPORT (${enquiries.length} enq, ${applications.length} app) -> ${recipientEmail} (emailSent=${mailResult.sent})`);

      return res.json({
        success: true,
        emailSent: mailResult.sent,
        reason: mailResult.reason,
        recipientEmail,
      });
    } catch (err) {
      console.error('Error processing /api/send-owner-report:', err);
      return res.status(500).json({ success: false, error: 'Failed to generate owner report email.' });
    }
  });

  // Frontend serving (Vite middleware in dev, dist in production)
  const distPath = path.resolve(process.cwd(), 'dist');
  if (process.env.NODE_ENV === 'production' && fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Register Hub server running at http://localhost:${PORT} (listening on 0.0.0.0:${PORT})`);
  });
}

startServer();
