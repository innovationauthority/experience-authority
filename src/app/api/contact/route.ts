import { publisher } from '../../../lib/publisher';
import { contactTopics } from '../../../lib/contact-topics';

const attempts = new Map<string, { count: number, until: number }>();
function limited(ip: string) {
  const now = Date.now();
  const entry = attempts.get(ip);
  if (entry && entry.until > now) return ++entry.count > 5;
  if (attempts.size >= 4096) {
    for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
    if (attempts.size >= 4096) return true;
  }
  attempts.set(ip, { count: 1, until: now + 600000 });
  return false;
}

function result(status: number) {
  return Response.json({ ok: status === 200 }, {status, headers: {'Cache-Control':'no-store'}});
}

export async function POST(request: Request) {
  const headers = request.headers;
  if (headers.get('origin') !== new URL(request.url).origin) return result(403);
  if (headers.get('content-type')?.split(';')[0] !== 'application/json') return result(415);
  if (!request.body || Number(headers.get('content-length')) > 24576) return result(413);
  let input;
  try {
    const reader = request.body.getReader();
    const decoder = new TextDecoder();
    let raw = '', size = 0;
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 24576) { await reader.cancel(); return result(413); }
      raw += decoder.decode(value, {stream:true});
    }
    input = JSON.parse(raw + decoder.decode());
  } catch { return result(400); }
  if (!input || input.website || !['name','email','topic','message','id'].every(k => typeof input[k] === 'string')) return result(400);
  const name = input.name.trim(), email = input.email.trim(), message = input.message.trim();
  const {topic, id} = input;
  if (!name || name.length > 100 || /[\r\n\0]/.test(name) ||
      email.length > 254 || !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(email) ||
      !message || message.length > 4000 || !contactTopics.includes(topic) ||
      !/^[a-f0-9-]{36}$/i.test(id)) return result(400);

  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return result(503);
  if (limited(headers.get('x-vercel-forwarded-for') || 'local')) return result(429);
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method:'POST', redirect:'error', signal:AbortSignal.timeout(10000),
      headers:{ Authorization:'Bearer ' + key, 'Content-Type':'application/json', 'Idempotency-Key':'ea-' + id },
      body:JSON.stringify({
        from: process.env.EA_EMAIL_FROM?.trim() || 'Experience Authority <ea@forms.experienceauthority.com>',
        to:[publisher.email], reply_to:email, subject:'EA · ' + topic,
        text:[name, email, topic, '', message].join('\n'),
      }),
    });
    if (response.ok) {
      const receipt = await response.json();
      if (typeof receipt?.id === 'string' && receipt.id) return result(200);
    }
  } catch { /* Never log the submission or provider credentials. */ }
  return result(502);
}
