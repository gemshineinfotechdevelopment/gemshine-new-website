import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { fullAddress, site, whatsappUrl } from "@/lib/site";
import ContactForm from "./ContactForm";
import { Reveal } from "./ui";

export default function Contact() {
  const q = encodeURIComponent(site.mapQuery);
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="wrap">
        <Reveal><h2 className="h2">Contact Us</h2><p className="lead mt-4">Tell us what you need. Call, email, message us on WhatsApp or use the form.</p></Reveal>
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h3 className="text-2xl font-bold tracking-[0.1em]">{site.name}</h3>
            <address className="mt-5 space-y-1 not-italic">
              <p className="flex gap-4 py-2 text-mist"><MapPin className="mt-1 h-5 w-5 shrink-0 text-cyan" aria-hidden />{fullAddress}</p>
              <a href={site.phoneHref} className="flex min-h-12 items-center gap-4 hover:text-cyan"><Phone className="h-5 w-5 shrink-0 text-cyan" aria-hidden />{site.phone}</a>
              <a href={`mailto:${site.email}`} className="flex min-h-12 items-center gap-4 break-all hover:text-cyan"><Mail className="h-5 w-5 shrink-0 text-cyan" aria-hidden />{site.email}</a>
            </address>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost facet mt-5 w-full sm:w-auto"><MessageCircle className="h-5 w-5 text-cyan" aria-hidden />Chat on WhatsApp</a>
            <div className="edge facet mt-8 [--c:22px]">
              <div className="facet overflow-hidden bg-midnight [--c:22px]">
                <iframe title="Map showing the GEMSHINE location in Satchiyapuram, Sivakasi" src={`https://www.google.com/maps?q=${q}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-80 w-full border-0" />
              </div>
            </div>
            <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-cyan hover:underline">Open in Google Maps</a>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
