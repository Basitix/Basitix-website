interface ContactEnv {
  CONTACT_WEBHOOK_URL?: string;
}

interface ContactContext {
  request: Request;
  env: ContactEnv;
}

// Lightweight per-isolate rate limiter (5 requests per 10 minutes per IP)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

function jsonResponse(body: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

export async function onRequestPost(context: ContactContext): Promise<Response> {
  const ip =
    context.request.headers.get('CF-Connecting-IP') ||
    context.request.headers.get('X-Forwarded-For') ||
    'unknown';

  if (isRateLimited(ip)) {
    return jsonResponse({ ok: false, error: 'rate_limited' }, 429);
  }

  let data: Record<string, string> = {};
  const contentType = context.request.headers.get('Content-Type') || '';

  try {
    if (contentType.includes('application/json')) {
      const parsed = (await context.request.json()) as Record<string, unknown>;
      for (const [k, v] of Object.entries(parsed)) {
        data[k] = typeof v === 'string' ? v.trim() : String(v ?? '').trim();
      }
    } else {
      const formData = await context.request.formData();
      for (const [k, v] of formData.entries()) {
        data[k] = typeof v === 'string' ? v.trim() : '';
      }
    }
  } catch {
    return jsonResponse({ ok: false, error: 'invalid_payload' }, 400);
  }

  // Honeypot check: silently accept bots without forwarding
  if (data.website) {
    return jsonResponse({ ok: true }, 200);
  }

  const name = data.name || '';
  const email = data.email || '';
  const company = data.company || '';
  const message = data.message || '';
  const consent = data.consent === 'on' || data.consent === 'true';
  const lang = data.lang === 'en' ? 'en' : 'ar';

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (
    name.length < 2 ||
    name.length > 120 ||
    !emailPattern.test(email) ||
    message.length < 10 ||
    message.length > 4000 ||
    !consent
  ) {
    return jsonResponse({ ok: false, error: 'validation_failed' }, 400);
  }

  if (context.env.CONTACT_WEBHOOK_URL) {
    const forwardRes = await fetch(context.env.CONTACT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'basitix-web',
        lang,
        name,
        email,
        company,
        message,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!forwardRes.ok) {
      return jsonResponse({ ok: false, error: 'upstream_failed' }, 502);
    }
  }

  return jsonResponse({ ok: true }, 200);
}
