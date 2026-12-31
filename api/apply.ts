import { createHmac } from 'node:crypto';

const ROLE_TITLES = new Set([
  'Campus Ambassadors',
  'Male & Female Event Promoters',
  'Social Media Promoters',
  'On-Ground Marketing Team',
  'PR and Marketing Team',
  'Creative Team',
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

interface Application {
  fullName: string;
  email: string;
  phone: string;
  age: string | null;
  collegeOrCityArea: string;
  role: string;
  instagramHandle: string | null;
  whyAntidote: string;
}

function cleanSingleLine(value: unknown, maxLength: number): string | null {
  if (typeof value !== 'string') return null;
  const cleaned = value.replace(/[\u0000-\u001f\u007f]/g, '').trim();
  return cleaned.length <= maxLength ? cleaned : null;
}

function getApplication(body: unknown): Application | null {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return null;

  const data = body as Record<string, unknown>;
  if (typeof data.website === 'string' && data.website.trim()) return null;

  const fullName = cleanSingleLine(data.fullName, 120);
  const email = cleanSingleLine(data.email, 254);
  const phone = cleanSingleLine(data.phone, 32);
  const age = cleanSingleLine(data.age ?? '', 8);
  const collegeOrCityArea = cleanSingleLine(data.collegeOrCityArea, 160);
  const role = cleanSingleLine(data.role, 80);
  const instagramHandle = cleanSingleLine(data.instagramHandle ?? '', 60);
  const whyAntidote =
    typeof data.whyAntidote === 'string'
      ? data.whyAntidote
          .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
          .trim()
      : null;

  if (
    !fullName ||
    fullName.length < 2 ||
    !email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !phone ||
    !/^[+\d().\s-]+$/.test(phone) ||
    phone.replace(/\D/g, '').length < 10 ||
    phone.replace(/\D/g, '').length > 15 ||
    age === null ||
    (age !== '' && !/^\d{1,2}$/.test(age)) ||
    !collegeOrCityArea ||
    collegeOrCityArea.length < 2 ||
    !role ||
    !ROLE_TITLES.has(role) ||
    instagramHandle === null ||
    !whyAntidote ||
    whyAntidote.length < 10 ||
    whyAntidote.length > 5000
  ) {
    return null;
  }

  return {
    fullName,
    email,
    phone,
    age: age || null,
    collegeOrCityArea,
    role,
    instagramHandle: instagramHandle || null,
    whyAntidote,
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

  const application = getApplication(req.body);
  if (!application) {
    sendError(res, 400, 'Please check your application fields and try again.');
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
      error: 'The application service is not configured yet.',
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
      `${supabaseUrl}/rest/v1/rpc/consume_team_application_rate_limit`,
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
    sendError(res, 502, 'The application service is temporarily unavailable.');
    return;
  }

  if (rateLimitResponse.status === 404) {
    res.status(503).json({
      code: 'not_configured',
      error: 'The team application database table has not been set up yet.',
    });
    return;
  }

  if (!rateLimitResponse.ok) {
    console.error('Team application rate limit check failed:', rateLimitResponse.status);
    sendError(res, 502, 'The application service is temporarily unavailable.');
    return;
  }

  let withinRateLimit: unknown;
  try {
    withinRateLimit = await rateLimitResponse.json();
  } catch {
    sendError(res, 502, 'The application service is temporarily unavailable.');
    return;
  }
  if (withinRateLimit !== true) {
    sendError(res, 429, 'Too many applications were sent. Please try again in an hour.');
    return;
  }

  let databaseResponse: Response;
  try {
    databaseResponse = await fetch(`${supabaseUrl}/rest/v1/team_applications`, {
      method: 'POST',
      signal: AbortSignal.timeout(8000),
      headers: {
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        full_name: application.fullName,
        email: application.email,
        phone: application.phone,
        age: application.age,
        college_or_area: application.collegeOrCityArea,
        role: application.role,
        instagram_handle: application.instagramHandle,
        why_antidote: application.whyAntidote,
      }),
    });
  } catch {
    sendError(res, 502, 'We could not save your application. Please try again.');
    return;
  }

  if (databaseResponse.status === 404) {
    res.status(503).json({
      code: 'not_configured',
      error: 'The team application database table has not been set up yet.',
    });
    return;
  }

  if (!databaseResponse.ok) {
    console.error('Team application storage failed:', databaseResponse.status);
    sendError(res, 502, 'We could not save your application. Please try again.');
    return;
  }

  const emailText = [
    `New team application (${application.role})`,
    '',
    `Name: ${application.fullName}`,
    `Role: ${application.role}`,
    `Email: ${application.email}`,
    `Phone: ${application.phone}`,
    `Age: ${application.age || 'N/A'}`,
    `College / Area: ${application.collegeOrCityArea}`,
    `Instagram: ${application.instagramHandle || 'N/A'}`,
    '',
    'Why Antidote / Experience:',
    application.whyAntidote,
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
        reply_to: application.email,
        subject: `[Antidote Team Application] ${application.role} — ${application.fullName}`,
        text: emailText,
      }),
    });
  } catch {
    sendError(
      res,
      502,
      'Your application was saved, but the notification email could not be sent. Please do not submit it again.',
      true
    );
    return;
  }

  if (!emailResponse.ok) {
    console.error('Team application notification failed:', emailResponse.status);
    sendError(
      res,
      502,
      'Your application was saved, but the notification email could not be sent. Please do not submit it again.',
      true
    );
    return;
  }

  res.status(200).json({ ok: true });
}
