const LIMITS = { name: 120, company: 160, email: 200, phone: 40, service: 120, message: 5000 }
const TYPES = new Set(['general', 'quotation'])
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value, max, multiline = false) {
  if (typeof value !== 'string') return ''
  const text = multiline ? value : value.replace(/[\r\n]+/g, ' ')
  return text.trim().slice(0, max)
}

function parseBody(body) {
  if (body && typeof body === 'object') return body
  try {
    return JSON.parse(body || '{}')
  } catch {
    return {}
  }
}

async function saveEnquiry(enquiry) {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) return false
  const res = await fetch(`${url}/rest/v1/enquiries`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(enquiry),
  })
  if (!res.ok) console.error('Enquiry insert failed:', res.status, await res.text())
  return res.ok
}

async function sendEmail(enquiry) {
  const apiKey = process.env.RESEND_API_KEY
  const to = (process.env.ENQUIRY_TO_EMAIL || '').split(',').map((s) => s.trim()).filter(Boolean)
  if (!apiKey || to.length === 0) return false
  const label = enquiry.type === 'quotation' ? 'Quotation request' : 'Enquiry'
  const text = [
    `Type: ${label}`,
    `Name: ${enquiry.name}`,
    `Company: ${enquiry.company || '-'}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone || '-'}`,
    `Service: ${enquiry.service || '-'}`,
    '',
    enquiry.message,
  ].join('\n')
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.ENQUIRY_FROM_EMAIL || 'Vision Total Logistics <onboarding@resend.dev>',
      to,
      reply_to: enquiry.email,
      subject: `${label} from ${enquiry.name}`,
      text,
    }),
  })
  if (!res.ok) console.error('Enquiry email failed:', res.status, await res.text())
  return res.ok
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const body = parseBody(req.body)

  // Honeypot filled in: pretend success so bots don't retry.
  if (body._gotcha) return res.status(200).json({ ok: true })

  const enquiry = {
    type: TYPES.has(body.type) ? body.type : 'general',
    name: clean(body.name, LIMITS.name),
    company: clean(body.company, LIMITS.company),
    email: clean(body.email, LIMITS.email),
    phone: clean(body.phone, LIMITS.phone),
    service: clean(body.service, LIMITS.service),
    message: clean(body.message, LIMITS.message, true),
  }

  if (!enquiry.name || !EMAIL_RE.test(enquiry.email) || !enquiry.message) {
    return res.status(400).json({ error: 'Please provide your name, a valid email address and a message.' })
  }

  const [saved, emailed] = await Promise.all([
    saveEnquiry(enquiry).catch((err) => {
      console.error('Enquiry insert error:', err)
      return false
    }),
    sendEmail(enquiry).catch((err) => {
      console.error('Enquiry email error:', err)
      return false
    }),
  ])

  if (!saved && !emailed) {
    return res.status(500).json({ error: 'We could not send your enquiry. Please try again or contact us directly.' })
  }
  return res.status(200).json({ ok: true })
}
