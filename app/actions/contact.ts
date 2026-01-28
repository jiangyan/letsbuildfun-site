'use server'

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export async function sendContactEmail(formData: FormData) {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const subject = formData.get('subject') as string
  const message = formData.get('message') as string

  if (!name || !email || !subject || !message) {
    return { success: false, error: 'All fields are required.' }
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return { success: false, error: 'Please provide a valid email address.' }
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY is not configured')
    return { success: false, error: 'Email service is not configured. Please email us directly at jiangyan@letsbuild.fun.' }
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Lets Build Fun Contact <noreply@letsbuild.fun>',
        to: 'jiangyan@letsbuild.fun',
        reply_to: email,
        subject: `[Contact Form] ${subject}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px;">
            <h2 style="color: #1F3440;">New Contact Form Submission</h2>
            <hr style="border: none; border-top: 1px solid #e5e7eb;" />
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
            <hr style="border: none; border-top: 1px solid #e5e7eb;" />
            <h3 style="color: #1F3440;">Message</h3>
            <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
            <hr style="border: none; border-top: 1px solid #e5e7eb;" />
            <p style="color: #9ca3af; font-size: 12px;">
              Sent from letsbuild.fun contact form
            </p>
          </div>
        `,
      }),
    })

    if (!res.ok) {
      const errorData = await res.json().catch(() => null)
      console.error('Resend API error:', res.status, errorData)
      return { success: false, error: 'Failed to send message. Please try again or email us directly.' }
    }

    return { success: true }
  } catch (err) {
    console.error('Contact form error:', err)
    return { success: false, error: 'Failed to send message. Please try again or email us directly.' }
  }
}
