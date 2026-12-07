"use client";
import Link from "next/link";
import { Mail, MessageCircle, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { services, site, whatsappUrl } from "@/lib/site";

const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
type Mode = "message" | "business";

function Field({ label, name, required, type = "text", autoComplete }: { label: string; name: string; required?: boolean; type?: string; autoComplete?: string }) {
  return <label className="block text-sm font-semibold">{label}{!required && <span className="font-normal text-mist"> (optional)</span>}<input className="field mt-1.5" name={name} type={type} required={required} autoComplete={autoComplete} maxLength={160} /></label>;
}

export default function ContactForm({ initialMode = "message", initialService = "" }: { initialMode?: Mode; initialService?: string }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [service, setService] = useState(initialService);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const on = (e: Event) => { setMode("business"); setService((e as CustomEvent<string>).detail); setStatus(""); };
    window.addEventListener("enquire", on);
    return () => window.removeEventListener("enquire", on);
  }, []);

  function compose() {
    const data = Object.fromEntries(new FormData(form.current!)) as Record<string, string>;
    const subject = mode === "business" ? `Business enquiry: ${data.Service}` : "Website message";
    const body = Object.entries(data).filter(([k, v]) => k !== "website" && v.trim()).map(([k, v]) => `${k}: ${v.trim()}`).join("\n");
    return { data, subject: `${subject} from ${data.Name}`, body };
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const { data, subject, body } = compose();
    if (data.website) return; // spam trap
    if (!endpoint) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus(`Your email app should open with the message ready. Press send there to deliver it. If nothing opens, email ${site.email} or use WhatsApp.`);
      return;
    }
    setSending(true); setStatus("");
    try {
      const { website: _trap, ...fields } = data;
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...fields, subject }) });
      if (!res.ok) throw new Error();
      form.current?.reset(); setService("");
      setStatus("Message sent. We will reply using the details you gave.");
    } catch {
      setStatus(`The message was not sent. Check your connection and try again, or email ${site.email}.`);
    } finally { setSending(false); }
  }

  const viaWhatsApp = () => { if (!form.current?.reportValidity()) return; const { subject, body } = compose(); window.open(whatsappUrl(`${subject}\n\n${body}`), "_blank", "noopener"); };

  return (
    <div className="edge facet [--c:18px] sm:[--c:26px]">
      <div className="facet overflow-hidden bg-[#04102b] p-4 [--c:18px] min-[375px]:p-5 sm:p-8 sm:[--c:26px]">
        <div role="group" aria-label="Form type" className="grid grid-cols-2 gap-1 bg-midnight p-1">
          {([["message", "Contact form"], ["business", "Business enquiry"]] as const).map(([m, label]) => (
            <button key={m} type="button" aria-pressed={mode === m} onClick={() => { setMode(m); setStatus(""); }} className={`min-h-11 cursor-pointer px-2 py-2 text-xs font-bold transition-colors sm:min-h-12 sm:text-sm ${mode === m ? "bg-cyber text-white" : "text-mist hover:text-white"}`}>{label}</button>
          ))}
        </div>
        <form ref={form} onSubmit={submit} className="mt-5 grid gap-4 sm:mt-6 sm:grid-cols-2">
          <Field label="Your name" name="Name" required autoComplete="name" />
          <Field label="Email" name="Email" type="email" required autoComplete="email" />
          <Field label="Phone" name="Phone" type="tel" required={mode === "business"} autoComplete="tel" />
          {mode === "message" ? <Field label="Subject" name="Subject" /> : (
            <>
              <Field label="Company name" name="Company" required autoComplete="organization" />
              <label className="block min-w-0 text-sm font-semibold">Service needed
                <select className="field mt-1.5" name="Service" required value={service} onChange={(e) => setService(e.target.value)}>
                  <option value="" disabled>Choose a service</option>
                  {services.map((s) => <option key={s.key}>{s.title}</option>)}
                  <option>Not sure yet</option>
                </select>
              </label>
              <label className="block min-w-0 text-sm font-semibold">Timeline<span className="font-normal text-mist"> (optional)</span>
                <select className="field mt-1.5" name="Timeline" defaultValue=""><option value="">Not specified</option><option>As soon as possible</option><option>Within 1 month</option><option>1 to 3 months</option><option>Just exploring</option></select>
              </label>
            </>
          )}
          <label className="block min-w-0 text-sm font-semibold sm:col-span-2">{mode === "message" ? "Message" : "Project requirements"}
            <textarea className="field mt-1.5 min-h-32" name="Message" required maxLength={1500} />
          </label>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="sr-only" />
          <p className="text-xs text-mist sm:col-span-2 sm:text-sm">We use these details only to respond to you. Please do not include passwords or other sensitive information. <Link href="/privacy/" className="text-cyan underline">Privacy Policy</Link></p>
          <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row">
            <button type="submit" disabled={sending} className="btn btn-primary facet w-full flex-1 disabled:opacity-60">{endpoint ? <Send className="h-4 w-4 shrink-0" aria-hidden /> : <Mail className="h-4 w-4 shrink-0" aria-hidden />}{sending ? "Sending…" : endpoint ? (mode === "message" ? "Send message" : "Send enquiry") : "Send by email"}</button>
            <button type="button" onClick={viaWhatsApp} className="btn btn-ghost facet w-full flex-1"><MessageCircle className="h-4 w-4 shrink-0" aria-hidden />Send on WhatsApp</button>
          </div>
          <p role="status" className="text-sm text-cyan sm:col-span-2">{status}</p>
        </form>
      </div>
    </div>
  );
}
