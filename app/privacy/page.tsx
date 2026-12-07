import type { Metadata } from "next";
import { fullAddress, site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How GEMSHINE INFOTECH handles information you share through this website." };

const sections: [string, string][] = [
  ["Information you give us", "When you use a contact or business enquiry form, you may share your name, email address, phone number, company name, the service you need, your timeline and your message. You can also contact us by phone, email or WhatsApp."],
  ["How the forms send information", process.env.NEXT_PUBLIC_FORM_ENDPOINT ? "Form details are sent to a form-handling service, which passes them to us. Choosing WhatsApp opens WhatsApp with your message filled in." : "This website does not store form entries. Choosing email opens your own email app, and choosing WhatsApp opens WhatsApp, with your message filled in. We receive it only when you send it."],
  ["How we use it", "We use your information to respond to your enquiry, discuss and provide the services you request, and keep related business records. We do not sell your personal information."],
  ["Third-party services", "The contact section includes an embedded Google Map. Loading it connects your browser to Google, which may collect information and use cookies under its own privacy policy. Email, WhatsApp, social networks and our website host also operate under their own policies and may keep technical logs."],
  ["Cookies and analytics", "This website's own code does not set advertising or analytics cookies."],
  ["Keeping and protecting information", "We keep enquiry information only as long as needed for the purposes above or as the law requires, and take reasonable steps to protect it. No method of transmission or storage is completely secure."],
  ["Your choices", "You may ask to see, correct or delete the personal information you have shared with us, or withdraw your consent to further contact, subject to applicable law."],
  ["Changes to this policy", "We may update this policy. The latest version and its date will appear on this page."],
];

export default function Privacy() {
  return (
    <main id="main" className="wrap !max-w-3xl pb-16 pt-28 sm:pb-24 sm:pt-36">
      <h1 className="h2">Privacy Policy</h1>
      <p className="mt-4 text-mist">Last updated: 30 November 2026</p>
      {sections.map(([h, p]) => <section key={h} className="mt-10"><h2 className="text-xl font-semibold">{h}</h2><p className="lead mt-3">{p}</p></section>)}
      <section className="mt-10"><h2 className="text-xl font-semibold">Contact</h2><p className="lead mt-3">{site.name}, {fullAddress} Email <a className="text-cyan underline" href={`mailto:${site.email}`}>{site.email}</a> or call <a className="text-cyan underline" href={site.phoneHref}>{site.phone}</a>.</p></section>
    </main>
  );
}
