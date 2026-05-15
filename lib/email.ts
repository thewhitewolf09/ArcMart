import { Resend } from 'resend'
import type { WaitlistFormData } from './validations'

function getResend() {
  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) throw new Error('RESEND_API_KEY is not configured')
  return new Resend(apiKey)
}

// const FROM = 'ArcMart <hello@arcmart.in>' // Uncomment this once you buy and verify your domain
const FROM = 'onboarding@resend.dev' // Resend's testing email

export async function sendConfirmationEmail(data: WaitlistFormData): Promise<void> {
  const resend = getResend()

  if (data.type === 'homeowner') {
    await resend.emails.send({
      from: FROM,
      to: data.email,
      subject: "You're on the ArcMart waitlist 🏗️",
      html: homeownerEmailHtml(data.fullName, data.city),
    })
  } else if (data.type === 'supplier') {
    await resend.emails.send({
      from: FROM,
      to: data.email,
      subject: 'ArcMart early supplier access confirmed',
      html: supplierEmailHtml(data.ownerName, data.businessName),
    })
  } else if (data.type === 'contractor') {
    await resend.emails.send({
      from: FROM,
      to: data.email,
      subject: "You're on the ArcMart contractor waitlist",
      html: contractorEmailHtml(data.contactName, data.companyName),
    })
  }
  // Service providers are contacted primarily via WhatsApp/phone
}

function base(title: string, body: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#f4f5f7;font-family:Inter,system-ui,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" role="presentation">
<tr><td align="center" style="padding:40px 16px;">
<table width="600" cellpadding="0" cellspacing="0" role="presentation" style="max-width:600px;width:100%;background:#00103f;border-radius:16px;overflow:hidden;">
<tr><td style="padding:40px 48px 32px;text-align:center;">
<span style="font-size:22px;font-weight:800;color:#f4f5f7;letter-spacing:-0.02em;">ArcMart</span>
</td></tr>
<tr><td style="padding:0 48px 48px;">${body}</td></tr>
<tr><td style="padding:24px 48px;border-top:1px solid #122750;text-align:center;">
<p style="margin:0;font-size:12px;color:#5e6b87;">© 2026 ArcMart. All rights reserved.<br/>
<a href="https://arcmart.in/privacy" style="color:#5e6b87;">Privacy Policy</a> &middot;
<a href="https://arcmart.in/terms" style="color:#5e6b87;">Terms of Service</a></p>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`
}

function homeownerEmailHtml(name: string, city: string) {
  return base(
    "You're on the ArcMart waitlist",
    `<h1 style="margin:0 0 16px;font-size:28px;font-weight:800;color:#f4f5f7;line-height:1.2;">You're in, ${name}.</h1>
<p style="margin:0 0 24px;font-size:16px;color:#96a1b3;line-height:1.6;">
  Thank you for joining the ArcMart waitlist. You're among the first homeowners who'll get access when we launch in ${city}.
</p>
<div style="background:#122750;border-radius:12px;padding:24px;margin-bottom:24px;">
  <p style="margin:0 0 12px;font-size:13px;font-weight:600;color:#96a1b3;letter-spacing:0.1em;text-transform:uppercase;">What's coming for you</p>
  <ul style="margin:0;padding:0 0 0 20px;color:#f4f5f7;font-size:15px;line-height:1.8;">
    <li>Free AI floor plan generation (up to 3 variants)</li>
    <li>Priority access at launch — before the public</li>
    <li>Free detailed BoQ report (first 500 signups)</li>
  </ul>
</div>
<p style="margin:0;font-size:14px;color:#5e6b87;line-height:1.6;">
  We'll send you a launch invite as soon as ArcMart is live in your city. Keep an eye on your inbox.
</p>`
  )
}

function supplierEmailHtml(ownerName: string, businessName: string) {
  return base(
    'ArcMart early supplier access confirmed',
    `<h1 style="margin:0 0 16px;font-size:28px;font-weight:800;color:#f4f5f7;line-height:1.2;">Welcome, ${ownerName}.</h1>
<p style="margin:0 0 24px;font-size:16px;color:#96a1b3;line-height:1.6;">
  <strong style="color:#f4f5f7;">${businessName}</strong> is now on the ArcMart early supplier waitlist. You'll be among the first suppliers listed on the platform.
</p>
<div style="background:#122750;border-radius:12px;padding:24px;margin-bottom:24px;">
  <p style="margin:0 0 12px;font-size:13px;font-weight:600;color:#96a1b3;letter-spacing:0.1em;text-transform:uppercase;">Your early supplier benefits</p>
  <ul style="margin:0;padding:0 0 0 20px;color:#f4f5f7;font-size:15px;line-height:1.8;">
    <li>First 6 months free listing (worth up to ₹9,999)</li>
    <li>Priority placement in your category</li>
    <li>Direct access to our team before launch</li>
    <li>Verified supplier badge on your profile</li>
  </ul>
</div>
<p style="margin:0;font-size:14px;color:#5e6b87;line-height:1.6;">
  Our team will reach out to you personally to complete your onboarding before launch.
</p>`
  )
}

function contractorEmailHtml(contactName: string, companyName: string) {
  return base(
    "You're on the ArcMart contractor waitlist",
    `<h1 style="margin:0 0 16px;font-size:28px;font-weight:800;color:#f4f5f7;line-height:1.2;">You're confirmed, ${contactName}.</h1>
<p style="margin:0 0 24px;font-size:16px;color:#96a1b3;line-height:1.6;">
  <strong style="color:#f4f5f7;">${companyName}</strong> is now on the ArcMart contractor waitlist. We'll connect you with homeowners who are actively planning builds in your city.
</p>
<div style="background:#122750;border-radius:12px;padding:24px;margin-bottom:24px;">
  <p style="margin:0 0 12px;font-size:13px;font-weight:600;color:#96a1b3;letter-spacing:0.1em;text-transform:uppercase;">What to expect</p>
  <ul style="margin:0;padding:0 0 0 20px;color:#f4f5f7;font-size:15px;line-height:1.8;">
    <li>Verified leads from homeowners with real plans</li>
    <li>Escrow-backed payment assurance</li>
    <li>Build your verified reputation on the platform</li>
  </ul>
</div>
<p style="margin:0;font-size:14px;color:#5e6b87;line-height:1.6;">
  Our team will be in touch before launch to get you fully set up.
</p>`
  )
}
