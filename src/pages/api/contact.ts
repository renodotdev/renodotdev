import type { APIRoute } from "astro";
import { Resend } from "resend";
import { EMAIL } from "@/data/site";

export const prerender = false;

const json = (body: object, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

const escapeHtml = (text: string) =>
  text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const text = (value: unknown, max: number) =>
  typeof value === "string" && value.trim().length > 0 && value.length <= max ? value.trim() : null;

export const POST: APIRoute = async ({ request }) => {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return json({ error: "Invalid request" }, 400);
  }

  // Honeypot field: real visitors never fill it, so pretend it worked.
  if (data.website) return json({ message: "ok" }, 200);

  const name = text(data.name, 200);
  const email = text(data.email, 200);
  const message = text(data.message, 5000);
  if (!name || !email || !message) return json({ error: "Missing or too long fields" }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Invalid email format" }, 400);

  const apiKey = import.meta.env.RESEND_API_KEY || process.env.RESEND_API_KEY;
  if (!apiKey) {
    // Local development without a key: log it. In production this must fail
    // loudly so the form shows its WhatsApp/email fallback instead of losing a lead.
    if (import.meta.env.PROD) {
      console.error("Contact form: RESEND_API_KEY is not set");
      return json({ error: "Email is not configured" }, 500);
    }
    console.log("Contact form (not sent, no RESEND_API_KEY):", { name, email, message });
    return json({ message: "Logged locally" }, 200);
  }

  const { error } = await new Resend(apiKey).emails.send({
    from: "Contact Form <onboarding@resend.dev>",
    to: [EMAIL],
    replyTo: email,
    subject: `New message from ${name}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px;">
        <h2>New message from the website</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p style="white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</p>
        <p style="color: #6c757d; font-size: 14px;">Reply to this email to answer ${escapeHtml(name)}.</p>
      </div>
    `,
  });

  if (error) {
    console.error("Resend error:", error);
    return json({ error: "Failed to send email" }, 500);
  }
  return json({ message: "Email sent successfully" }, 200);
};
