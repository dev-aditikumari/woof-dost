import { buildOrder } from '../src/lib/order.js'

async function readBody(req) {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      return req.body.trim() ? JSON.parse(req.body) : {}
    }
    if (Buffer.isBuffer(req.body)) {
      const raw = req.body.toString('utf8').trim()
      return raw ? JSON.parse(raw) : {}
    }
    return req.body
  }

  const chunks = []
  for await (const chunk of req) chunks.push(chunk)
  const raw = Buffer.concat(chunks).toString('utf8').trim()
  return raw ? JSON.parse(raw) : {}
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  if (req.method === 'OPTIONS') {
    res.statusCode = 204
    res.end()
    return
  }

  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed. Use POST.' })
    return
  }

  let body
  try {
    body = await readBody(req)
  } catch {
    res.status(400).json({
      ok: false,
      errors: { form: 'We could not read the order details. Please try again.' },
    })
    return
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    res.status(400).json({
      ok: false,
      errors: { form: 'The order details were not in the expected format.' },
    })
    return
  }

  const customer = body.customer && typeof body.customer === 'object' ? body.customer : body
  const result = buildOrder({
    customer,
    payment: body.payment,
    items: body.items,
  })

  if (!result.ok) {
    res.status(400).json(result)
    return
  }

  res.status(200).json({ ok: true, order: result.order })
}
