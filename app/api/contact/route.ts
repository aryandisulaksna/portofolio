import { Resend } from 'resend'
import { NextResponse } from 'next/server'
import AutoReplyTemplate from '../../../emails/AutoReplyTemplate'

export const preferredRegion = 'sin1';

const RATE_WINDOW_MS = 60 * 60 * 1000;
const RATE_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (ipHits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (hits.length >= RATE_MAX) {
    ipHits.set(ip, hits);
    return true;
  }
  hits.push(now);
  ipHits.set(ip, hits);
  return false;
}

function stripHtml(input: string): string {
  return input.replace(/<[^>]*>?/gm, "").trim();
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  const body = await req.json();
  const name = stripHtml(String(body.name ?? ""));
  const email = stripHtml(String(body.email ?? ""));
  const kebutuhan = stripHtml(String(body.kebutuhan ?? "General"));
  const message = stripHtml(String(body.message ?? ""));
  const website = String(body.website ?? "");
  const turnstileToken = String(body.turnstileToken ?? "");

  if (!name || !email || !message) {
    return NextResponse.json({ error: "All required fields must be filled." }, { status: 400 });
  }
  if (name.length > 80 || email.length > 120 || message.length > 2000) {
    return NextResponse.json({ error: "Input exceeds maximum allowed length." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email format." }, { status: 400 });
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    if (!turnstileToken) {
      return NextResponse.json({ error: "Verification required." }, { status: 400 });
    }
    const verifyRes = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        secret: turnstileSecret,
        response: turnstileToken,
        remoteip: ip,
      }),
    });
    const verifyData = (await verifyRes.json()) as { success?: boolean };
    if (!verifyData.success) {
      return NextResponse.json({ error: "Verification failed." }, { status: 400 });
    }
  } else if (website) {
    // Honeypot triggered: pretend success without sending email
    return NextResponse.json({ ok: true });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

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
