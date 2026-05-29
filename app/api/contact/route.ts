import { Resend } from 'resend'
import { NextResponse } from 'next/server'
import AutoReplyTemplate from '../../../emails/AutoReplyTemplate'

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  const { name, email, kebutuhan, message } = await req.json()

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Field tidak lengkap' }, { status: 400 })
  }

  try {
    // 1. Notif ke Aryandi
    await resend.emails.send({
      from: 'Contact Form <noreply@aryandisulaksana.my.id>',
      to: [process.env.CONTACT_EMAIL!],
      replyTo: email,
      subject: `[Pesan Baru] ${kebutuhan} — dari ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;">
          <h2 style="color:#1a3a1a;margin-bottom:20px;">Pesan baru dari portfolio</h2>
          <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">
            <tr><td style="padding:8px 0;color:#666;width:120px;font-size:14px;">Nama</td><td style="padding:8px 0;font-weight:bold;font-size:14px;">${name}</td></tr>
            <tr style="border-top:1px solid #eee;"><td style="padding:8px 0;color:#666;font-size:14px;">Email</td><td style="padding:8px 0;font-size:14px;"><a href="mailto:${email}" style="color:#1a3a1a;">${email}</a></td></tr>
            <tr style="border-top:1px solid #eee;"><td style="padding:8px 0;color:#666;font-size:14px;">Kebutuhan</td><td style="padding:8px 0;font-size:14px;">${kebutuhan}</td></tr>
          </table>
          <div style="background:#f5f5f0;border-radius:8px;padding:16px;">
            <p style="margin:0;color:#333;font-size:14px;line-height:1.7;">${message.replace(/\n/g, '<br>')}</p>
          </div>
          <div style="margin-top:20px;">
            <a href="mailto:${email}?subject=Re: ${kebutuhan}" style="display:inline-block;background:#1a3a1a;color:#fff;padding:10px 24px;border-radius:8px;font-size:14px;font-weight:bold;text-decoration:none;">Balas Email</a>
          </div>
        </div>
      `,
    })

    // 2. Auto-reply ke pengirim
    await resend.emails.send({
      from: 'Aryandi Sulaksana <noreply@aryandisulaksana.my.id>',
      to: [email],
      subject: 'Pesan kamu sudah saya terima 👋',
      react: AutoReplyTemplate({ name, kebutuhan, message }),
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Resend error:', error)
    return NextResponse.json({ error: 'Gagal mengirim email' }, { status: 500 })
  }
}
