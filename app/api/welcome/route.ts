import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  if (!process.env.SENVOR_API_KEY?.startsWith("sv_test_")) {
    return new Response(null, { status: 403 })
  }
  const { email, name, userId } = await request.json()

  const res = await fetch('https://app.usesenvor.com/api/transactional', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.SENVOR_API_KEY}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `welcome/${userId}`,
    },
    body: JSON.stringify({
      to: email,
      from_name: 'Acme',
      from_address: 'hi@acme.com',
      subject: 'Welcome to Acme',
      text: `Hi ${name}, thanks for signing up!`,
    }),
  })

  const data = await res.json()
  if (!res.ok) return NextResponse.json({ error: data.error }, { status: res.status })
  return NextResponse.json(data, { status: res.status })
}
