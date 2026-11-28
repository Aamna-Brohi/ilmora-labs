"use client";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { CONTACT } from "@/lib/content";
import { contactSchema, SERVICES, type ContactInput } from "@/lib/validations";
import SectionHeading from "@/components/ui/SectionHeading";

const field = "mt-1.5 w-full rounded-md border border-white/30 bg-white/10 px-3.5 py-3 text-base text-white placeholder:text-white/50 focus:border-aqua";
type Status = { kind: "idle" } | { kind: "ok" } | { kind: "err"; msg: string };

export default function Contact() {
  const started = useRef(Date.now());
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactInput>({ resolver: zodResolver(contactSchema), defaultValues: { service: undefined } });

  const onSubmit = async (data: ContactInput) => {
    setStatus({ kind: "idle" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, startedAt: started.current }) });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.ok) { setStatus({ kind: "ok" }); reset(); } else setStatus({ kind: "err", msg: j.error || "Something went wrong. Please try again." });
    } catch { setStatus({ kind: "err", msg: "Network error. Please check your connection or contact us directly." }); }
  };
  const err = (m?: string, id?: string) => m && <p id={id} role="alert" className="mt-1 text-sm text-[#ffd27a]">{m}</p>;

  return (
    <section id="contact" className="content-section bg-navy text-white"><div className="site-container grid gap-9 lg:grid-cols-[minmax(0,0.9fr)_minmax(25rem,1.1fr)] lg:gap-16">
      <div>
        <SectionHeading dark eyebrow="Book a consultation" title="Let's Digitize Your Institution.">Tell us about your institution and discover how ILMORA Labs can help modernize your operations.</SectionHeading>
        <ul className="mt-8">
          {[["Email", `mailto:${CONTACT.email}`, CONTACT.email], ["Phone", `tel:${CONTACT.tel}`, CONTACT.phone], ["LinkedIn", CONTACT.linkedin, "linkedin.com/company/ilmora-labs"]].map(([k, h, v]) => (
            <li key={k} className="border-b border-white/20 py-3"><small className="block text-sm text-[#8fb8c9]">{k}</small><a className="font-bold hover:text-aqua" href={h} {...(k === "LinkedIn" ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{v}</a></li>
          ))}
          <li className="border-b border-white/20 py-3"><small className="block text-sm text-[#8fb8c9]">Location</small>{CONTACT.location}</li>
        </ul>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4" aria-label="Consultation request form">
        <div className="absolute -left-[9999px]" aria-hidden><label>Website<input tabIndex={-1} autoComplete="off" {...register("website")} /></label></div>
        <div><label className="text-sm font-bold" htmlFor="name">Full Name</label><input id="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby="e-name" {...register("name")} />{err(errors.name?.message, "e-name")}</div>
        <div><label className="text-sm font-bold" htmlFor="institution">Academy / Institution Name</label><input id="institution" autoComplete="organization" className={field} aria-invalid={!!errors.institution} aria-describedby="e-inst" {...register("institution")} />{err(errors.institution?.message, "e-inst")}</div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="text-sm font-bold" htmlFor="email">Email Address</label><input id="email" type="email" inputMode="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby="e-email" {...register("email")} />{err(errors.email?.message, "e-email")}</div>
          <div><label className="text-sm font-bold" htmlFor="phone">Phone Number</label><input id="phone" type="tel" inputMode="tel" autoComplete="tel" className={field} aria-invalid={!!errors.phone} aria-describedby="e-phone" {...register("phone")} />{err(errors.phone?.message, "e-phone")}</div>
        </div>
        <div><label className="text-sm font-bold" htmlFor="service">Interested Service</label>
          <select id="service" defaultValue="" className={field} aria-invalid={!!errors.service} aria-describedby="e-service" {...register("service")}>
            <option value="" disabled className="text-ink">Select a service</option>{SERVICES.map((s) => <option key={s} value={s} className="text-ink">{s}</option>)}
          </select>{err(errors.service?.message, "e-service")}</div>
        <div><label className="text-sm font-bold" htmlFor="message">Message</label><textarea id="message" rows={4} className={field} aria-invalid={!!errors.message} aria-describedby="e-msg" {...register("message")} />{err(errors.message?.message, "e-msg")}</div>
        <button type="submit" disabled={isSubmitting} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-amber px-6 py-3 font-bold text-navy transition hover:bg-[#ffc247] active:scale-[0.97] disabled:opacity-70">
          {isSubmitting && <Loader2 className="size-5 animate-spin" aria-hidden />}{isSubmitting ? "Sending…" : "Book a Consultation"}
        </button>
        <div role="status" aria-live="polite">
          {status.kind === "ok" && <p className="font-bold text-aqua">Thank you. Your request has been sent and we will get back to you soon.</p>}
          {status.kind === "err" && <p className="text-[#ffd27a]">{status.msg} You can reach us at <a className="font-bold underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or <a className="font-bold underline" href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a>.</p>}
        </div>
      </form>
    </div></section>
  );
}
