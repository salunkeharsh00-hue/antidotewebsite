import { createHmac } from 'node:crypto';

const INQUIRY_TYPES = new Set([
  'Event Management',
  'Sponsorship',
  'Brand Collaboration',
  'Artist Collaboration',
  'College Events',
  'Campus Ambassador',
  'Other',
]);

const FORM_CONTEXTS = new Set([
  'General Contact',
  'Homepage Contact',
  'Partnership Enquiry',
]);

interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
  socket?: { remoteAddress?: string };
}

interface ApiResponse {
  status(code: number): ApiResponse;
  setHeader(name: string, value: string): void;
  json(body: unknown): void;
}

interface Inquiry {
  source: string;
  fullName: string;
  email: string;
  phone: string;
  company: string | null;
  interest: string;
  details: string;
}

function cleanSingleLine(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string') return null;
  const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, '').trim();
  return cleaned.length <= maxLength ? cleaned : null;
}

function getInquiry(body: unknown): Inquiry | null {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;

  const data = body as Record<string, unknown>;
  if (typeof data.website === 'string' && data.website.trim()) return null;

  const source = cleanSingleLine(data.source, 80);
  const fullName = cleanSingleLine(data.fullName, 120);
  const email = cleanSingleLine(data.email, 254);
  const phone = cleanSingleLine(data.phone, 32);
  const company = cleanSingleLine(data.company ?? '', 160);
  const interest = cleanSingleLine(data.interest, 40);
  const details =
    typeof data.details === 'string'
      ? data.details
          .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
          .trim()
      : null;

  if (
    !source ||
    !FORM_CONTEXTS.has(source) ||
    !fullName ||
    fullName.length < 2 ||
    !email ||
    email.length < 3 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !phone ||
    !/^[+\d().\s-]+$/.test(phone) ||
    phone.replace(/\D/g, '').length < 10 ||
    phone.replace(/\D/g, '').length > 15 ||
    company === null ||
    !interest ||
    !INQUIRY_TYPES.has(interest) ||
    !details ||
    details.length < 10 ||
    details.length > 5000
  ) {
    return null;
  }

  return {
    source,
    fullName,
    email,
    phone,
    company: company || null,
    interest,
    details,
  };
}

function getClientIp(req: ApiRequest): string | null {
  const forwardedFor = req.headers['x-forwarded-for'];
  const forwardedValue = Array.isArray(forwardedFor) ? forwardedFor[0] : forwardedFor;
  return forwardedValue?.split(',')[0].trim() || req.socket?.remoteAddress || null;
}

function sendError(res: ApiResponse, status: number, error: string, stored = false) {
  res.status(status).json({ error, ...(stored ? { stored: true } : {}) });
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendError(res, 405, 'Method not allowed.');
    return;
  }

  const inquiry = getInquiry(req.body);
  if (!inquiry) {
    sendError(res, 400, 'Please check the inquiry fields and try again.');
    return;
  }

  const supabaseUrl = process.env.SUPABASE_URL?.trim().replace(/\/+$/, '');
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || 'antidotentertainment@gmail.com';

  if (!supabaseUrl || !supabaseKey || !resendKey || !fromEmail) {
    res.status(503).json({
      code: 'not_configured',
      error: 'The contact form service is not configured yet.',
    });
    return;
  }

  const clientIp = getClientIp(req);
  if (!clientIp) {
    sendError(res, 400, 'Unable to verify this request. Please try again.');
    return;
  }

  const rateLimitSecret = process.env.RATE_LIMIT_SECRET?.trim() || supabaseKey;
  const ipHash = createHmac('sha256', rateLimitSecret).update(clientIp).digest('hex');
  let rateLimitResponse: Response;
  try {
    rateLimitResponse = await fetch(
      `${supabaseUrl}/rest/v1/rpc/consume_contact_rate_limit`,
      {
        method: 'POST',
        signal: AbortSignal.timeout(8000),
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ p_ip_hash: ipHash }),
      }
    );
  } catch {
    sendError(res, 502, 'The contact form service is temporarily unavailable.');
    return;
  }

  if (!rateLimitResponse.ok) {
    console.error('Contact form rate limit check failed:', rateLimitResponse.status);
    sendError(res, 502, 'The contact form service is temporarily unavailable.');
    return;
  }

  let withinRateLimit: unknown;
  try {
    withinRateLimit = await rateLimitResponse.json();
  } catch {
    sendError(res, 502, 'The contact form service is temporarily unavailable.');
    return;
  }
  if (withinRateLimit !== true) {
    sendError(res, 429, 'Too many inquiries were sent. Please try again in an hour.');
    return;
  }

  let databaseResponse: Response;
  try {
    databaseResponse = await fetch(`${supabaseUrl}/rest/v1/contact_inquiries`, {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        source: inquiry.source,
        full_name: inquiry.fullName,
        email: inquiry.email,
        phone: inquiry.phone,
        company: inquiry.company,
        interest: inquiry.interest,
        details: inquiry.details,
      }),
    });
  } catch {
    sendError(res, 502, 'We could not save your inquiry. Please try again.');
    return;
  }

  if (!databaseResponse.ok) {
    console.error('Contact inquiry storage failed:', databaseResponse.status);
    sendError(res, 502, 'We could not save your inquiry. Please try again.');
    return;
  }

  const emailText = [
    `New website inquiry (${inquiry.source})`,
    '',
    `Name: ${inquiry.fullName}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone}`,
    `Company / Brand: ${inquiry.company || 'N/A'}`,
    `Interested in: ${inquiry.interest}`,
    '',
    'Details:',
    inquiry.details,
  ].join('\n');

  let emailResponse: Response;
  try {
    emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: inquiry.email,
        subject: `[Antidote Website] ${inquiry.interest} — ${inquiry.fullName}`,
        text: emailText,
      }),
    });
  } catch {
    sendError(
      res,
      502,
      'Your inquiry was saved, but the notification email could not be sent. Please do not submit it again.',
      true
    );
    return;
  }

  if (!emailResponse.ok) {
    console.error('Contact inquiry notification failed:', emailResponse.status);
    sendError(
      res,
      502,
      'Your inquiry was saved, but the notification email could not be sent. Please do not submit it again.',
      true
    );
    return;
  }

  res.status(200).json({ ok: true });
}
