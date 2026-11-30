/**
 * POST /api/contact — booking requests from /reservar.
 *
 * Sends the request by email through Resend (https://resend.com).
 * Set these in Netlify → Site configuration → Environment variables:
 *   RESEND_API_KEY   API key from Resend
 *   BOOKING_EMAIL_TO address that receives the requests (e.g. hola@barnacamperpark.es)
 *   BOOKING_EMAIL_FROM verified sender, e.g. "Barna Camper Park <reservas@barnacamperpark.es>"
 *
 * If they are missing the function answers 503, so the form shows its error
 * state (with the WhatsApp / phone fallback) instead of silently losing a booking.
 */

declare const Netlify: { env: { get(name: string): string | undefined } }

type Booking = Record<string, unknown>

const REQUIRED = ['arrival', 'departure', 'name', 'email', 'phone', 'plate'] as const

const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

const json = (status: number, body: object) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

export default async (req: Request) => {
  if (req.method !== 'POST') return json(405, { error: 'method_not_allowed' })

  let data: Booking
  try {
    data = (await req.json()) as Booking
  } catch {
    return json(400, { error: 'invalid_json' })
  }
  if (!data || typeof data !== 'object') return json(400, { error: 'invalid_body' })

  const missing = REQUIRED.filter((k) => !String(data[k] ?? '').trim())
  if (missing.length) return json(400, { error: 'missing_fields', fields: missing })
  if (!/^\S+@\S+\.\S+$/.test(String(data.email))) return json(400, { error: 'invalid_email' })
  if (data.privacy !== true) return json(400, { error: 'privacy_not_accepted' })
  if (JSON.stringify(data).length > 10_000) return json(413, { error: 'too_large' })

  const key = Netlify.env.get('RESEND_API_KEY')
  const to = Netlify.env.get('BOOKING_EMAIL_TO')
  const from = Netlify.env.get('BOOKING_EMAIL_FROM') ?? 'Barna Camper Park <onboarding@resend.dev>'
  if (!key || !to) {
    console.error('contact: RESEND_API_KEY / BOOKING_EMAIL_TO not configured', JSON.stringify(data))
    return json(503, { error: 'not_configured' })
  }

  const rows: [string, unknown][] = [
    ['Llegada', data.arrival],
    ['Salida', data.departure],
    ['Noches', data.nights],
    ['Total estimado', `${data.total ?? ''} ${data.currency ?? ''}`],
    ['Vehículo', data.vehicle],
    ['Longitud', data.length],
    ['Electricidad', data.electricity],
    ['Nombre', data.name],
    ['Email', data.email],
    ['Teléfono', data.phone],
    ['Matrícula', data.plate],
    ['Personas', data.people],
    ['Mascota', data.pet],
    ['Comentarios', data.comments],
  ]
  const html = `<h2>Nueva solicitud de reserva</h2><table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><th align="left" style="border-bottom:1px solid #eee">${k}</th><td style="border-bottom:1px solid #eee">${esc(v)}</td></tr>`)
    .join('')}</table>`
  const text = rows.map(([k, v]) => `${k}: ${v ?? ''}`).join('\n')

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from,
      to: to.split(',').map((s) => s.trim()),
      reply_to: String(data.email),
      subject: `Reserva: ${String(data.name).slice(0, 80)} · ${data.arrival} → ${data.departure}`,
      html,
      text,
    }),
  })

  if (!res.ok) {
    console.error('contact: Resend error', res.status, await res.text())
    return json(502, { error: 'send_failed' })
  }
  return json(200, { ok: true })
}

export const config = { path: '/api/contact' }
