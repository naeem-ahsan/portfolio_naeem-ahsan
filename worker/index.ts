import { fieldNames, fields, serviceOptions, validateEnquiry } from '../src/data/enquiry.ts';

interface Env {
  RESEND_API_KEY?: string;
  ENQUIRY_FROM?: string;
  ENQUIRY_TO?: string;
  ENQUIRY_LIMIT?: { limit(input: { key: string }): Promise<{ success: boolean }> };
}

const maxBytes = 32 * 1024;

function reply(status: number, body: object = {}, headers: Record<string, string> = {}) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let text = '';
  let bytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > maxBytes) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
  return JSON.parse(text + decoder.decode());
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== '/api/enquiry') return reply(404);
    if (request.method !== 'POST') return reply(405, {}, { Allow: 'POST' });
    if (request.headers.get('Origin') !== url.origin) return reply(403);
    if (request.headers.get('Content-Type')?.split(';')[0].trim().toLowerCase() !== 'application/json') {
      return reply(415);
    }
    if (Number(request.headers.get('Content-Length')) > maxBytes) return reply(413);

    try {
      if (!env.ENQUIRY_LIMIT) return reply(503);
      const key = request.headers.get('CF-Connecting-IP') || 'unknown';
      const { success } = await env.ENQUIRY_LIMIT.limit({ key });
      if (!success) return reply(429, {}, { 'Retry-After': '60' });
    } catch {
      return reply(503);
    }

    let input;
    try {
      input = await readBody(request);
    } catch {
      return reply(400);
    }
    if (!input || typeof input !== 'object' || Array.isArray(input) || input.fax !== '') return reply(400);
    const { values, errors } = validateEnquiry(input);
    if (Object.keys(errors).length) return reply(422, { errors });

    const { RESEND_API_KEY, ENQUIRY_FROM, ENQUIRY_TO } = env;
    if (!RESEND_API_KEY || !ENQUIRY_FROM || !ENQUIRY_TO) return reply(503);
    const service = serviceOptions.find(option => option.id === values.service)!.title;
    const text = fieldNames.filter(name => values[name]).map(name =>
      `${fields[name].label}: ${name === 'service' ? service : values[name]}`
    ).join('\n\n');

    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: ENQUIRY_FROM,
          to: [ENQUIRY_TO],
          reply_to: values.email,
          subject: `Project enquiry: ${service}`,
          text,
        }),
        redirect: 'error',
        signal: AbortSignal.timeout(10000),
      });
      if (!response.ok) return reply(502);
      const result = await response.json() as { id?: string };
      if (typeof result?.id !== 'string' || !result.id.trim()) return reply(502);
      return reply(200, { accepted: true });
    } catch {
      return reply(502);
    }
  },
};
