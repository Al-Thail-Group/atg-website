import { NextResponse } from "next/server";
import { COUNTRY_BY_ISO } from "@/lib/country-codes";

/**
 * POST /api/contact: emails the enquiry to CONTACT_TO_SCRAP_PROJECT through Resend
 * (https://resend.com, free tier). Env: RESEND_API_KEY, CONTACT_TO_SCRAP_PROJECT, CONTACT_FROM,
 * CONTACT_CC (optional, comma-separated; defaults to it@althailoman.com for every enquiry).
 */

const SUBJECTS = [
  "Sell Scrap",
  "Buy Products",
  "Start Project",
];

const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  }
  hits.set(ip, [...recent, now]);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const company = clean(body.company, 150);
  // Country code (ISO key from the picker) + digits only, emailed as "+91 9999999999".
  const country = COUNTRY_BY_ISO[clean(body.phoneCode, 2)];
  const phoneDigits = clean(body.phone, 40).replace(/[\s\-().]/g, "");
  const phone = country && /^\d{4,15}$/.test(phoneDigits) ? `+${country.dial} ${phoneDigits}` : "";
  const subject = SUBJECTS.includes(String(body.subject)) ? String(body.subject) : "";
  const message = clean(body.message, 4000);

  if (!name || !company || !phone || !subject || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { error: "Please fill in all fields" },
      { status: 400 },
    );
  }

  const key = process.env.RESEND_API_KEY;
  // Buy Products enquiries go to their own mailbox; Sell Scrap and Start Project use CONTACT_TO_SCRAP_PROJECT.
  const to =
    (subject === "Buy Products" ? process.env.CONTACT_TO_PRODUCTS : undefined) ||
    process.env.CONTACT_TO_SCRAP_PROJECT;
  const cc = (process.env.CONTACT_CC ?? "it@althailoman.com")
    .split(",")
    .map((a) => a.trim())
    .filter((a) => a && a.toLowerCase() !== to?.toLowerCase());
  if (!key || !to) {
    console.error("Contact form: RESEND_API_KEY or CONTACT_TO_SCRAP_PROJECT is not set.");
    return NextResponse.json({ error: "The contact form is not available right now." }, { status: 500 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || "Al Thail Website <onboarding@resend.dev>",
      to: [to],
      ...(cc.length ? { cc } : {}),
      reply_to: email,
      subject: `[Website] ${subject} - ${name}`.replace(/[\r\n]+/g, " "),
      html: `<p><b>Name:</b> ${esc(name)}</p>
<p><b>Email:</b> ${esc(email)}</p>
<p><b>Company:</b> ${esc(company)}</p>
<p><b>Phone:</b> ${esc(phone) || "-"}</p>
<p><b>Subject:</b> ${esc(subject)}</p>
<p><b>Message:</b></p>
<p>${esc(message).replace(/\n/g, "<br>")}</p>`,
    }),
  });

  if (!res.ok) {
    console.error("Contact form: Resend error", res.status, await res.text());
    return NextResponse.json(
      { error: "Sorry, your message could not be sent. Please email us directly." },
      { status: 502 },
    );
  }

  // Automatic acknowledgement to the visitor. A failure here must not turn a delivered enquiry into an error.
  try {
    const ack = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_AUTOREPLY_FROM || "Al Thail Group <autoreply@althailoman.com>",
        to: [email],
        subject: "Thank you for your enquiry",
        html: `<p>Dear Customer,</p>
<p>Thank you for your enquiry regarding our goods and services. We appreciate your interest in our company.</p>
<p>Your request has been forwarded to our team for review, and we will contact you shortly.</p>
<p>Regards,<br>Al Thail Group</p>
<p><i>This is an automated message. Please do not reply to this email.</i></p>`,
        text: `Dear Customer,

Thank you for your enquiry regarding our goods and services. We appreciate your interest in our company.

Your request has been forwarded to our team for review, and we will contact you shortly.

Regards,
Al Thail Group

This is an automated message. Please do not reply to this email.`,
      }),
    });
    if (!ack.ok) console.error("Contact form: auto-reply error", ack.status, await ack.text());
  } catch (err) {
    console.error("Contact form: auto-reply failed", err);
  }

  return NextResponse.json({ ok: true });
}
