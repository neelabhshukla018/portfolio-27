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
const MAX_BODY_BYTES = 16 * 1024;

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n\t]+/g, " ").trim();
}

function formatSubmissionTimestamp(date: Date): { ist: string; utc: string } {
  const ist = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  const utc = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);

  return { ist: `${ist} IST`, utc: `${utc} UTC` };
}

function pruneExpiredRateLimits(now: number) {
  if (rateLimitMap.size < 200) return;
  for (const [key, entry] of rateLimitMap.entries()) {
    if (now > entry.resetAt) {
      rateLimitMap.delete(key);
    }
  }
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  pruneExpiredRateLimits(now);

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

function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "?";
  const first = Array.from(parts[0])[0] ?? "";
  const last = parts.length > 1 ? Array.from(parts[parts.length - 1])[0] ?? "" : "";
  return (first + last).toUpperCase() || "?";
}

function getFirstName(name: string): string {
  const first = name.trim().split(/\s+/)[0];
  return first || name.trim();
}

function buildEmailHtml(params: {
  name: string;
  email: string;
  subject: string;
  message: string;
  ist: string;
  utc: string;
}): string {
  const safeName = escapeHtml(params.name);
  const safeFirstName = escapeHtml(getFirstName(params.name));
  const safeInitials = escapeHtml(getInitials(params.name));
  const safeEmail = escapeHtml(params.email);
  const safeSubject = escapeHtml(params.subject);
  const safeMessage = escapeHtml(params.message).replace(/\r?\n/g, "<br />");
  const safeIst = escapeHtml(params.ist);
  const safeUtc = escapeHtml(params.utc);
  const previewText = escapeHtml(
    `${params.name} (${params.email}) — ${params.message.replace(/\s+/g, " ").trim().slice(0, 110)}`
  );
  const mailtoHref = `mailto:${encodeURIComponent(params.email)}?subject=${encodeURIComponent(`Re: ${params.subject}`)}`;

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light" />
    <meta name="supported-color-schemes" content="light" />
    <title>${safeSubject}</title>
    <style>
      @media only screen and (max-width: 560px) {
        .email-outer {
          padding: 24px 12px !important;
        }
        .email-card-pad {
          padding: 28px 22px !important;
        }
        .email-sender-pad {
          padding: 18px 18px !important;
        }
        .email-title {
          font-size: 23px !important;
        }
        .email-cta {
          display: block !important;
          text-align: center !important;
        }
      }
    </style>
  </head>
  <body style="margin:0; padding:0; background-color:#F8F0ED; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:#302326; -webkit-font-smoothing:antialiased; -webkit-text-size-adjust:100%;">
    <!-- Hidden inbox preview text -->
    <div style="display:none; max-height:0; overflow:hidden; mso-hide:all; font-size:1px; line-height:1px; color:#F8F0ED; opacity:0;">
      ${previewText}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; background-color:#F8F0ED;">
      <tr>
        <td align="center" class="email-outer" style="padding:52px 20px 44px;">

          <!-- Subtle Brand Mark Above Card -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px; width:100%; margin:0 auto 20px;">
            <tr>
              <td style="padding:0 6px; font-family:Georgia, 'Times New Roman', serif; font-size:16px; font-style:italic; color:#302326; letter-spacing:0.01em;">
                neel<span style="color:#B85C70;">X</span>dev
              </td>
              <td align="right" style="padding:0 6px;">
                <span style="display:inline-block; padding:5px 12px; background-color:#F1E2DE; border:1px solid #E8D5D3; border-radius:9999px; font-family:'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace; font-size:10px; letter-spacing:0.12em; text-transform:uppercase; color:#963F55; font-weight:600;">
                  New Inquiry
                </span>
              </td>
            </tr>
          </table>

          <!-- Main Spacious Card -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px; width:100%; margin:0 auto; background-color:#FFF9F6; border:1px solid #E8D5D3; border-radius:20px; overflow:hidden; box-shadow:0 18px 48px rgba(48,35,38,0.06);">
            <!-- Delicate Rose Accent Rule -->
            <tr>
              <td style="height:4px; background-color:#B85C70; font-size:0; line-height:0;">&nbsp;</td>
            </tr>

            <tr>
              <td class="email-card-pad" style="padding:44px 48px 40px;">

                <!-- Subject Header -->
                <p style="margin:0 0 12px; font-family:'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace; font-size:10px; letter-spacing:0.16em; text-transform:uppercase; color:#B85C70; font-weight:600;">
                  Portfolio Contact Form
                </p>
                <h1 class="email-title" style="margin:0 0 14px; font-family:Georgia, 'Times New Roman', serif; font-size:28px; line-height:1.28; font-weight:500; letter-spacing:-0.01em; color:#302326; word-break:break-word;">
                  ${safeSubject}
                </h1>
                <p style="margin:0 0 34px; font-size:13px; line-height:1.5; color:#A18E93;">
                  Received ${safeIst} &nbsp;&middot;&nbsp; ${safeUtc}
                </p>

                <!-- Spacious Sender Card -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; background-color:#FBF4F1; border:1px solid #EBDAD7; border-radius:14px; margin:0 0 36px;">
                  <tr>
                    <td class="email-sender-pad" style="padding:22px 24px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;">
                        <tr>
                          <td width="56" valign="middle" style="width:56px; padding-right:16px;">
                            <div style="width:44px; height:44px; line-height:44px; text-align:center; border-radius:9999px; background-color:#F1E2DE; border:1px solid #E9C6CC; font-family:Georgia, 'Times New Roman', serif; font-size:16px; font-weight:600; color:#963F55;">
                              ${safeInitials}
                            </div>
                          </td>
                          <td valign="middle">
                            <p style="margin:0 0 3px; font-size:16px; font-weight:600; line-height:1.35; color:#302326;">
                              ${safeName}
                            </p>
                            <p style="margin:0; font-size:14px; line-height:1.4;">
                              <a href="mailto:${safeEmail}" style="color:#963F55; text-decoration:none;">${safeEmail}</a>
                            </p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>

                <!-- Message Body -->
                <p style="margin:0 0 16px; font-family:'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace; font-size:10px; letter-spacing:0.16em; text-transform:uppercase; color:#A18E93; font-weight:600;">
                  Message
                </p>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; margin:0 0 40px;">
                  <tr>
                    <td style="border-left:3px solid #E9C6CC; padding:2px 0 2px 22px; font-size:15.5px; line-height:1.85; color:#302326; word-break:break-word;">
                      ${safeMessage}
                    </td>
                  </tr>
                </table>

                <!-- Hairline Divider -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%; margin:0 0 32px;">
                  <tr>
                    <td style="height:1px; background-color:#E8D5D3; font-size:0; line-height:0;">&nbsp;</td>
                  </tr>
                </table>

                <!-- Action Row -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;">
                  <tr>
                    <td>
                      <a href="${mailtoHref}" class="email-cta" style="display:inline-block; padding:14px 30px; background-color:#B85C70; border-radius:9999px; font-size:14px; font-weight:600; letter-spacing:0.01em; color:#FFFFFF; text-decoration:none;">
                        Reply to ${safeFirstName} &rarr;
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-top:16px; font-size:13px; line-height:1.6; color:#76646A;">
                      Or simply reply to this email &mdash; replies go straight to <a href="mailto:${safeEmail}" style="color:#963F55; text-decoration:none;">${safeEmail}</a>.
                    </td>
                  </tr>
                </table>

              </td>
            </tr>
          </table>

          <!-- Quiet Footer Outside Card -->
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px; width:100%; margin:26px auto 0;">
            <tr>
              <td align="center" style="padding:0 16px; font-size:12px; line-height:1.7; color:#A18E93;">
                Sent from the contact form on your portfolio<br />
                Delivered securely via Resend to neelabhshukla79@gmail.com
              </td>
            </tr>
          </table>

        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip")?.trim() ||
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

    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const contentLength = Number(contentLengthHeader);
      if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
        return NextResponse.json(
          {
            ok: false,
            error: "Message payload is too large. Please shorten your message.",
          },
          { status: 413 }
        );
      }
    }

    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          error: "Message payload is too large. Please shorten your message.",
        },
        { status: 413 }
      );
    }

    let body: unknown;
    try {
      body = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: "Invalid request payload. Please try again.",
        },
        { status: 400 }
      );
    }

    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          error:
            firstIssue?.message || "Please check the form fields and try again.",
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message, website } = parsed.data;

    // Silent drop for bots filling the hidden honeypot field
    if (website && website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you! Your message has been received.",
      });
    }

    const resend = getResendClient();
    if (!resend) {
      console.error("[contact] Missing RESEND_API_KEY environment variable.");
      return NextResponse.json(
        {
          ok: false,
          error:
            "Contact email service is temporarily unavailable. Please reach out directly at neelabhshukla79@gmail.com.",
        },
        { status: 503 }
      );
    }

    const cleanName = sanitizeHeaderValue(name);
    const cleanSubject = sanitizeHeaderValue(subject);
    const { ist, utc } = formatSubmissionTimestamp(new Date());

    const { data, error } = await resend.emails.send({
      from: getSenderAddress(),
      to: [CONTACT_RECIPIENT],
      replyTo: email,
      subject: `[Portfolio] ${cleanSubject} — ${cleanName}`,
      text: [
        "New Portfolio Inquiry",
        "---------------------",
        `Name: ${name}`,
        `Email: ${email}`,
        `Subject: ${subject}`,
        `Received: ${ist} (${utc})`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: buildEmailHtml({
        name,
        email,
        subject,
        message,
        ist,
        utc,
      }),
    });

    if (error || !data?.id) {
      console.error(
        "[contact] Resend delivery failed:",
        error?.name || "UnknownError",
        error?.message || "Missing acceptance ID"
      );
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
  } catch (err) {
    console.error(
      "[contact] Unexpected error:",
      err instanceof Error ? err.message : "Unknown error"
    );
    return NextResponse.json(
      {
        ok: false,
        error: "Something went wrong while sending your message. Please try again.",
      },
      { status: 500 }
    );
  }
}
