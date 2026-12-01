import nodemailer from "nodemailer";

export interface EmailAttachment {
  filename: string;
  content: Buffer;
  contentType?: string;
}

export interface EmailData {
  to: string;
  subject: string;
  html: string;
  text?: string;
  attachments?: EmailAttachment[];
}

export type EmailDeliveryResult =
  | { ok: true; provider: "resend" | "smtp"; messageId: string }
  | { ok: false; code: "not_configured" | "provider_error"; error: string };

function cleanFrom(): string {
  const from = process.env.EMAIL_FROM?.trim() || process.env.SMTP_FROM?.trim();
  return from || "Lightspeed Analyzer <analyzer@lightspeedtech.com.ng>";
}

/**
 * Sends through Resend first (best fit for Vercel serverless), then SMTP.
 * Never reports false success: callers can accurately tell visitors when email
 * delivery has not been configured yet.
 */
export async function sendEmail(data: EmailData): Promise<EmailDeliveryResult> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) return sendWithResend(data, resendKey);

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim() || process.env.SMTP_PASSWORD?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || "587");

  if (!smtpHost || !smtpUser || !smtpPass) {
    return {
      ok: false,
      code: "not_configured",
      error:
        "Email delivery is not configured. Add RESEND_API_KEY or SMTP_HOST, SMTP_USER and SMTP_PASS on the server.",
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: process.env.SMTP_SECURE === "true" || smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
      connectionTimeout: 12_000,
      greetingTimeout: 12_000,
      socketTimeout: 20_000,
    });

    // Verify the connection before send so auth/connection errors are handled
    // cleanly rather than generating false lead-delivery claims.
    await transporter.verify();
    const info = await transporter.sendMail({
      from: cleanFrom(),
      to: data.to,
      subject: data.subject,
      text: data.text ?? data.html.replace(/<[^>]*>/g, ""),
      html: data.html,
      attachments: data.attachments?.map((a) => ({
        filename: a.filename,
        content: a.content,
        contentType: a.contentType ?? "application/pdf",
      })),
    });

    console.info("[EMAIL SENT]", { provider: "smtp", messageId: info.messageId });
    return { ok: true, provider: "smtp", messageId: info.messageId };
  } catch (error) {
    console.error("[EMAIL SMTP ERROR]", error instanceof Error ? error.message : "unknown");
    return {
      ok: false,
      code: "provider_error",
      error: "The mail provider could not deliver this report right now. Please try again later.",
    };
  }
}

async function sendWithResend(data: EmailData, apiKey: string): Promise<EmailDeliveryResult> {
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: cleanFrom(),
        to: [data.to],
        subject: data.subject,
        html: data.html,
        text: data.text ?? data.html.replace(/<[^>]*>/g, ""),
        attachments: data.attachments?.map((a) => ({
          filename: a.filename,
          content: a.content.toString("base64"),
          content_type: a.contentType ?? "application/pdf",
        })),
      }),
      signal: AbortSignal.timeout(20_000),
    });

    const json = (await response.json().catch(() => ({}))) as { id?: string; message?: string; name?: string };
    if (!response.ok || !json.id) {
      console.error("[EMAIL RESEND ERROR]", { status: response.status, message: json.message ?? json.name });
      return {
        ok: false,
        code: "provider_error",
        error: "The mail provider could not deliver this report right now. Please try again later.",
      };
    }

    console.info("[EMAIL SENT]", { provider: "resend", messageId: json.id });
    return { ok: true, provider: "resend", messageId: json.id };
  } catch (error) {
    console.error("[EMAIL RESEND ERROR]", error instanceof Error ? error.message : "unknown");
    return {
      ok: false,
      code: "provider_error",
      error: "The mail provider could not deliver this report right now. Please try again later.",
    };
  }
}
