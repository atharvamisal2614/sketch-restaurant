import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import SectionHeading from "@/components/SectionHeading";
import { mapEmbedSrc, mapLink, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a table or enquire about the banquet hall and lawn at Sketch Restaurant near Alandi.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-ink pb-16 pt-40 text-cream">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow">Contact</p>
          <h1 className="mt-4 font-serif text-5xl sm:text-6xl">Let&apos;s plan your visit</h1>
          <p className="mt-3 font-marathi text-xl text-gold-soft">टेबल बुकिंग व कार्यक्रम चौकशीसाठी संपर्क करा</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <SectionHeading center={false} eyebrow="Reach us" title="We'd love to host you" />
          <dl className="mt-8 space-y-5 text-sm">
            <div><dt className="eyebrow">Phone</dt><dd className="mt-1"><a className="hover:text-gold" href={site.phoneHref}>{site.phone}</a></dd></div>
            <div><dt className="eyebrow">Alternate phone</dt><dd className="mt-1"><a className="hover:text-gold" href={site.phoneAltHref}>{site.phoneAlt}</a></dd></div>
            <div><dt className="eyebrow">Address</dt><dd className="mt-1">{site.address}</dd></div>
            <div><dt className="eyebrow">Hours</dt><dd className="mt-1">{site.hours}</dd></div>
          </dl>
          <a href={mapLink} target="_blank" rel="noreferrer" className="mt-8 inline-block text-sm text-gold underline-offset-4 hover:underline">Get directions →</a>
        </div>
        <div className="rounded-2xl border border-line bg-cream-deep/60 p-6 shadow-xl sm:p-8">
          <EnquiryForm />
        </div>
      </section>

      <iframe title="Map" src={mapEmbedSrc} className="h-[420px] w-full border-t border-line" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </>
  );
}
