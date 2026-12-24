import { Resend } from "resend";

export const CONTACT_RECIPIENT = "neelabhshukla79@gmail.com";

export function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey.trim().length === 0) {
    return null;
  }
  return new Resend(apiKey);
}

export function getSenderAddress() {
  const configured = process.env.CONTACT_FROM_EMAIL?.trim();
  if (configured && configured.length > 0) {
    return configured.includes("<")
      ? configured
      : `Neelabh Portfolio <${configured}>`;
  }
  return "Portfolio Contact <onboarding@resend.dev>";
}
