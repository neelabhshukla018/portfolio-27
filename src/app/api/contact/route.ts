import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema } from "@/lib/validation";
import {
  CONTACT_RECIPIENT,
  getResendClient,
  getSenderAddress,
} from "@/lib/resend";

// Lightweight in-memory rate limiter (5 requests / 10 min per IP)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  if (entry.count >= MAX_REQUESTS) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "anonymous";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Too many messages sent recently. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue?.message || "Please check the form fields and try again.",
        },
        { status: 400 }
      );
    }

    const { name, email, message, website } = parsed.data;

    // Silent drop for bots filling the hidden honeypot field
    if (website && website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you! Your message has been received.",
      });
    }

    const resend = getResendClient();
    if (!resend) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Contact email service is not configured yet (missing RESEND_API_KEY). Please reach out directly at neelabhshukla79@gmail.com.",
        },
        { status: 503 }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message).replaceAll("\n", "<br />");

    const { error } = await resend.emails.send({
      from: getSenderAddress(),
      to: [CONTACT_RECIPIENT],
      replyTo: email,
      subject: `Portfolio Inquiry from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; background:#F5F3EE; padding:28px; color:#252525;">
          <div style="max-width:560px; margin:0 auto; background:#FFFFFF; border:1px solid #DEDAD1; border-radius:14px; padding:28px;">
            <p style="margin:0 0 8px; font-size:11px; letter-spacing:0.14em; text-transform:uppercase; color:#D97745;">New Portfolio Message</p>
            <h2 style="margin:0 0 18px; font-size:22px; font-weight:600; color:#252525;">${safeName}</h2>
            <p style="margin:0 0 18px; font-size:14px; color:#66645F;"><strong>Reply-To:</strong> ${safeEmail}</p>
            <div style="border-top:1px solid #DEDAD1; padding-top:16px; font-size:15px; line-height:1.65; color:#252525;">
              ${safeMessage}
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Unable to deliver your message right now. Please try emailing neelabhshukla79@gmail.com directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thank you for reaching out! Your message has been sent.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request payload. Please try again.",
      },
      { status: 400 }
    );
  }
}
