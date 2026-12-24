import assert from 'node:assert/strict';
import test from 'node:test';
import worker from '../worker/index.ts';
import { budgets, serviceOptions } from '../src/data/enquiry.ts';
import { services } from '../src/data/services.ts';

const origin = 'https://portfolio.example';
const brief = {
  fullName: 'Test Visitor', email: 'visitor@example.org', service: 'other',
  description: 'Fix a broken form.', fax: '',
};
const config = {
  RESEND_API_KEY: 'test-only',
  ENQUIRY_FROM: 'sender@example.org',
  ENQUIRY_TO: 'inbox@example.org',
  ENQUIRY_LIMIT: { limit: async () => ({ success: true }) },
};

function submit(data = brief, env = config, headers = {}) {
  return worker.fetch(new Request(origin + '/api/enquiry', {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json', ...headers },
    body: typeof data === 'string' ? data : JSON.stringify(data),
  }), env);
}

test('every Services link maps to an enquiry option', () => {
  for (const service of services) assert(serviceOptions.some(option => service.id === option.id));
});

test('only same-origin JSON POSTs with bounded payloads and an empty trap are accepted', async () => {
  assert.equal((await worker.fetch(new Request(origin + '/api/enquiry'), config)).status, 405);
  assert.equal((await submit(brief, config, { Origin: 'https://other.example' })).status, 403);
  assert.equal((await submit(brief, config, { 'Content-Type': 'text/plain' })).status, 415);
  assert.equal((await submit('{')).status, 400);
  assert.equal((await submit({ ...brief, fax: 'spam' })).status, 400);
  assert.equal((await submit('x'.repeat(40000), config, { 'Content-Length': '40000' })).status, 413);
  assert.equal((await submit('x'.repeat(40000))).status, 400);
});

test('rejects invalid fields before delivery', async () => {
  const response = await submit({
    fullName: ' ', email: 'no@example.org\nother@example.com', service: 'bogus',
    company: {}, description: '', timeline: 'x'.repeat(151), budget: 'anything', website: 'javascript:void(0)', fax: '',
  });
  assert.equal(response.status, 422);
  assert.equal(Object.keys((await response.json()).errors).length, 8);
  for (const website of ['https://login:pass@example.org', 'bad']) {
    assert.equal((await submit({ ...brief, website })).status, 422);
  }
});

test('fails closed without configuration and on rate limit', async () => {
  for (const key of Object.keys(config)) {
    const result = await submit(brief, { ...config, [key]: undefined });
    assert.equal(result.status, 503);
    assert.equal(result.headers.get('cache-control'), 'no-store');
  }
  const limited = await submit(brief, { ...config, ENQUIRY_LIMIT: { limit: async () => ({ success: false }) } });
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get('retry-after'), '60');
});

test('only provider acknowledgement results in success, with no private response data', async t => {
  const send = t.mock.method(globalThis, 'fetch', async () => Response.json({ id: 'test-id' }));
  for (const budget of ['', ...budgets]) {
    const result = await submit({ ...brief, budget, to: 'ignored@example.com', website: 'https://example.org' });
    assert.equal(result.status, 200);
    assert.deepEqual(await result.json(), { accepted: true });
    const [endpoint, init] = send.mock.calls.at(-1).arguments;
    assert.equal(endpoint, 'https://api.resend.com/emails');
    const message = JSON.parse(init.body);
    assert.deepEqual(message.to, [config.ENQUIRY_TO]);
    assert.equal(message.reply_to, brief.email);
    assert.equal(message.from, config.ENQUIRY_FROM);
    assert(message.text.includes(brief.description));
    if (budget) assert(message.text.includes(budget));
  }
  for (const result of [Response.json({}), Response.json({ error: 'private' }, { status: 401 }), new Response('invalid')]) {
    send.mock.mockImplementationOnce(async () => result);
    assert.equal((await submit()).status, 502);
  }
  send.mock.mockImplementationOnce(async () => { throw Error('private'); });
  assert.equal((await submit()).status, 502);
});
