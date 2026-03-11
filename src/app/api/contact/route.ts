import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, company, phone, message } = body

    if (!name || !email || !company || !phone || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }
    if (!/^\d{10}$/.test(String(phone).replace(/[\s\-().+]/g, ''))) {
      return NextResponse.json({ error: 'Invalid phone number' }, { status: 400 })
    }

    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': process.env.BREVO_API_KEY!,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        sender: { name: 'vroic Contact Form', email: 'contact@vroic.com' },
        to: [{ email: 'office@vroic.com', name: 'vroic Team' }],
        subject: `Contact form: ${name} — ${company}`,
        htmlContent: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 580px; margin: 0 auto; padding: 40px 24px; background: #FAFAF9; color: #0B0B0B;">
            <div style="margin-bottom: 28px;">
              <span style="font-size: 18px; font-weight: 600; letter-spacing: -0.02em;">vroic</span>
              <span style="display: block; font-size: 12px; color: #737373; margin-top: 2px;">New contact form submission</span>
            </div>
            <div style="background: #FFFFFF; border: 1px solid rgba(0,0,0,0.08); border-radius: 16px; padding: 28px;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 16px 8px 0; color: #737373; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; width: 90px; vertical-align: top;">Name</td>
                  <td style="padding: 8px 0; font-size: 14px; color: #0B0B0B;">${name}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 16px 8px 0; color: #737373; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; vertical-align: top;">Email</td>
                  <td style="padding: 8px 0; font-size: 14px;"><a href="mailto:${email}" style="color: #2563EB; text-decoration: none;">${email}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 16px 8px 0; color: #737373; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; vertical-align: top;">Company</td>
                  <td style="padding: 8px 0; font-size: 14px; color: #0B0B0B;">${company}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 16px 8px 0; color: #737373; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; vertical-align: top;">Phone</td>
                  <td style="padding: 8px 0; font-size: 14px;"><a href="tel:${phone}" style="color: #0B0B0B; text-decoration: none;">${phone}</a></td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-top: 20px; border-top: 1px solid rgba(0,0,0,0.06);"></td>
                </tr>
                <tr>
                  <td colspan="2" style="padding-bottom: 8px; color: #737373; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em;">Message</td>
                </tr>
                <tr>
                  <td colspan="2" style="font-size: 14px; line-height: 1.75; color: #374151; white-space: pre-wrap;">${message}</td>
                </tr>
              </table>
            </div>
          </div>
        `,
      }),
    })

    const responseBody = await res.json().catch(() => null)
    console.log('[contact] Brevo status:', res.status)
    console.log('[contact] Brevo response:', JSON.stringify(responseBody, null, 2))

    if (!res.ok) {
      console.error('[contact] Brevo rejected the request')
      return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
    }

    return NextResponse.json({ success: true, messageId: responseBody?.messageId })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
