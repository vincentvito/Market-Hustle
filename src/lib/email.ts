import { getWorkerContext } from './cf-env'
import { isDev } from './env'

const FROM_NAME = 'Market Hustle'
const FROM_EMAIL = 'noreply@markethustle.game'

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function buildShell({
  heading,
  headingColor,
  description,
  bodyHtml,
  footnote,
}: {
  heading: string
  headingColor: string
  description: string
  bodyHtml: string
  footnote: string
}): string {
  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background-color:#000000;font-family:'Courier New','Lucida Console',monospace;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#000000;padding:40px 20px;">
    <tr><td align="center">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background-color:#000000;border:1px solid #2a3a4a;border-radius:8px;overflow:hidden;">
        <tr><td style="padding:32px 32px 24px;text-align:center;border-bottom:1px solid #2a3a4a;">
          <div style="font-size:24px;font-weight:bold;color:#c8d8e8;letter-spacing:2px;font-family:'Courier New',monospace;">MARKET HUSTLE</div>
          <div style="font-size:11px;color:#5a6a7a;margin-top:4px;letter-spacing:1px;">STOCK MARKET SIMULATOR</div>
        </td></tr>
        <tr><td style="padding:32px;">
          <div style="font-size:18px;font-weight:bold;color:${headingColor};margin-bottom:8px;">${escapeHtml(heading)}</div>
          <div style="font-size:13px;color:#a0b3c6;line-height:1.6;margin-bottom:24px;">${escapeHtml(description)}</div>
          ${bodyHtml}
          <div style="font-size:11px;color:#5a6a7a;line-height:1.5;">${escapeHtml(footnote)}</div>
        </td></tr>
        <tr><td style="padding:20px 32px;border-top:1px solid #2a3a4a;text-align:center;">
          <div style="font-size:10px;color:#5a6a7a;letter-spacing:0.5px;">Market Hustle · https://markethustle.game</div>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

async function sendEmail({
  to,
  subject,
  text,
  html,
  kind,
}: {
  to: string
  subject: string
  text: string
  html: string
  kind: 'otp' | 'pro_welcome'
}): Promise<void> {
  const { env } = getWorkerContext()

  if (!env.EMAIL) {
    if (!isDev && process.env.NODE_ENV === 'production') {
      throw new Error('EMAIL binding is not configured in production')
    }
    console.log(JSON.stringify({ event: 'email_dev_log', kind, to, subject }))
    if (process.env.NODE_ENV === 'development') {
      console.log(`[email:${kind}] to=${to}\n${text}`)
    }
    return
  }

  await env.EMAIL.send({
    from: { name: FROM_NAME, email: FROM_EMAIL },
    to,
    subject,
    text,
    html,
  })
}

export async function sendSignInOtpEmail(email: string, otp: string): Promise<void> {
  const subject = 'Market Hustle — Your Sign-In Code'
  const text = `Your Market Hustle verification code is: ${otp}\n\nEnter this code in Market Hustle to sign in. It expires in 10 minutes.\n\nIf you didn't request this code, you can safely ignore this email.`
  const html = buildShell({
    heading: 'Your Verification Code',
    headingColor: '#c8d8e8',
    description: 'Enter this code in Market Hustle to sign in. It expires in 10 minutes.',
    bodyHtml: `<div style="text-align:center;margin-bottom:24px;">
      <div style="font-size:12px;color:#5a6a7a;margin-bottom:8px;">Your code:</div>
      <div style="font-size:28px;font-weight:bold;color:#c8d8e8;letter-spacing:6px;font-family:'Courier New',monospace;">${escapeHtml(otp)}</div>
    </div>`,
    footnote: "If you didn't request this code, you can safely ignore this email.",
  })

  await sendEmail({ to: email, subject, text, html, kind: 'otp' })
}

export async function sendProWelcomeEmail(email: string, activateUrl: string): Promise<void> {
  const subject = 'Market Hustle — Welcome to Pro!'
  const text = `Welcome to Market Hustle Pro!\n\nYour purchase is confirmed and your Pro account is ready. Use the link below within 24 hours to sign in on any device (or sign in anytime with your email code):\n\n${activateUrl}\n\nIf you didn't make this purchase, please contact support.`
  const safeUrl = escapeHtml(activateUrl)
  const html = buildShell({
    heading: 'Welcome to Pro!',
    headingColor: '#00ff88',
    description: 'Your purchase is confirmed and your Pro account is ready. Use the link below within 24 hours to sign in on any device (or sign in anytime with your email code).',
    bodyHtml: `<div style="padding:12px 16px;border:1px solid #2a3a4a;border-radius:4px;margin-bottom:24px;background-color:rgba(0,255,136,0.05);">
      <div style="font-size:11px;color:#5a6a7a;letter-spacing:1px;margin-bottom:8px;">YOUR PRO PERKS</div>
      <div style="font-size:12px;color:#00ff88;line-height:1.8;">
        ✓ Unlimited games<br>
        ✓ Short selling &amp; 10X leverage<br>
        ✓ 45 &amp; 60-day challenges<br>
        ✓ Historical scenarios
      </div>
    </div>
    <table width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:8px 0 24px;">
      <a href="${safeUrl}" style="display:inline-block;padding:14px 32px;background-color:#00ff88;color:#000000;font-size:14px;font-weight:bold;font-family:'Courier New',monospace;text-decoration:none;letter-spacing:1px;border-radius:2px;">[ SIGN IN TO PRO ]</a>
    </td></tr></table>
    <div style="font-size:11px;color:#5a6a7a;word-break:break-all;margin-bottom:16px;">${safeUrl}</div>`,
    footnote: "If you didn't make this purchase, please contact support.",
  })

  await sendEmail({ to: email, subject, text, html, kind: 'pro_welcome' })
}
