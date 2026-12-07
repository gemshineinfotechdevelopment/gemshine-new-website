import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { fullAddress, site, whatsappUrl } from "@/lib/site";
import ContactForm from "./ContactForm";
import { Reveal } from "./ui";

export default function Contact() {
  const q = encodeURIComponent(site.mapQuery);
  return (
    <section id="contact" className="relative py-16 sm:py-24 lg:py-32">
      <div className="wrap">
        <Reveal><h2 className="h2">Contact Us</h2><p className="lead mt-4">Tell us what you need. Call, email, message us on WhatsApp or use the form.</p></Reveal>
        <div className="mt-10 grid items-start gap-8 sm:mt-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="min-w-0">
            <h3 className="text-xl font-bold tracking-[0.06em] sm:text-2xl sm:tracking-[0.1em]">{site.name}</h3>
            <address className="mt-5 space-y-1 not-italic">
              <p className="flex gap-3.5 py-2 text-sm text-mist sm:gap-4 sm:text-base"><MapPin className="mt-1 h-5 w-5 shrink-0 text-cyan" aria-hidden />{fullAddress}</p>
              <a href={site.phoneHref} className="flex min-h-12 items-center gap-3.5 text-sm hover:text-cyan sm:gap-4 sm:text-base"><Phone className="h-5 w-5 shrink-0 text-cyan" aria-hidden />{site.phone}</a>
              <a href={`mailto:${site.email}`} className="flex min-h-12 items-center gap-3.5 break-all text-sm hover:text-cyan sm:gap-4 sm:text-base"><Mail className="h-5 w-5 shrink-0 text-cyan" aria-hidden />{site.email}</a>
            </address>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-ghost facet mt-5 w-full sm:w-auto"><MessageCircle className="h-5 w-5 shrink-0 text-cyan" aria-hidden />Chat on WhatsApp</a>
            <div className="edge facet mt-8 [--c:16px] sm:[--c:22px]">
              <div className="facet overflow-hidden bg-midnight [--c:16px] sm:[--c:22px]">
                <iframe title="Map showing the GemShine Infotech location in Satchiyapuram, Sivakasi" src={site.mapEmbedUrl} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" className="block h-64 w-full border-0 sm:h-80" />
              </div>
            </div>
            <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-bold text-cyan hover:underline">Open in Google Maps</a>
          </div>
          <div className="min-w-0"><ContactForm /></div>
        </div>
      </div>
    </section>
  );
}
