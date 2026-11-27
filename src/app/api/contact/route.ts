import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validations";

export const runtime = "nodejs";
const hits = new Map<string, number[]>(); // best-effort, per-instance rate limit
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  if (recent.length >= 5) return NextResponse.json({ ok: false, error: "Too many requests. Please try again later." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, error: "Please check the form fields.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  const d = parsed.data;

  // Spam protection: honeypot filled or form submitted implausibly fast -> pretend success, send nothing.
  if (d.website || (d.startedAt && now - d.startedAt < 3000)) return NextResponse.json({ ok: true });

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ ok: false, code: "not_configured", error: "Online form delivery is not set up yet. Please email or call us directly." }, { status: 503 });

  try {
    const to = process.env.CONTACT_EMAIL || "ilmoralabs@gmail.com";
    const { error } = await new Resend(key).emails.send({
      from: process.env.CONTACT_FROM || "ILMORA Labs <onboarding@resend.dev>",
      to, replyTo: d.email,
      subject: `New consultation request: ${d.institution}`,
      html: `<h2>New consultation request</h2><p><b>Name:</b> ${esc(d.name)}</p><p><b>Institution:</b> ${esc(d.institution)}</p><p><b>Email:</b> ${esc(d.email)}</p><p><b>Phone:</b> ${esc(d.phone)}</p><p><b>Service:</b> ${esc(d.service)}</p><p><b>Message:</b><br>${esc(d.message).replace(/\n/g, "<br>")}</p>`,
    });
    if (error) throw new Error(error.message);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "We could not send your message. Please email or call us directly." }, { status: 502 });
  }
}
