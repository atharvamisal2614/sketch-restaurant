import type { Metadata } from "next";
import Image from "next/image";
import BanquetGallery from "@/components/BanquetGallery";
import EnquiryForm from "@/components/EnquiryForm";
import SectionHeading from "@/components/SectionHeading";
import { banquetHighlights, banquetImages, events } from "@/data/site";

export const metadata: Metadata = {
  title: "AC Banquet Hall",
  description: "Air-conditioned banquet hall near Alandi for weddings, receptions, birthdays, engagements and corporate events.",
};

export default function BanquetPage() {
  return (
    <>
      <section className="relative flex min-h-[78svh] items-end overflow-hidden bg-ink">
        <Image src="/images/banquet/banquet-14.webp" alt="Sketch AC banquet hall" fill preload sizes="100vw" className="slowzoom object-cover object-[50%_45%] opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/30" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 sm:px-8">
          <p className="eyebrow rise">Sketch Banquets</p>
          <h1 className="rise mt-4 max-w-3xl font-serif text-5xl leading-tight text-cream sm:text-6xl" style={{ animationDelay: "120ms" }}>
            An elegant AC banquet hall for every celebration
          </h1>
          <p className="rise mt-4 font-marathi text-xl text-gold-soft" style={{ animationDelay: "240ms" }}>
            त्या बँक्वेट हॉलमध्ये सर्व कार्यक्रम करू शकता
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:items-center">
        <SectionHeading
          center={false}
          eyebrow="The Hall"
          title="Grand, bright & beautifully lit"
          marathi="एसी बँक्वेट हॉल"
          text="Step into a spacious, fully air-conditioned hall with crystal chandeliers, soft cove lighting and graceful arched walls. A raised stage with a lush floral backdrop sets the scene, while dedicated buffet counters keep service smooth. Pair it with our party lawn and open space for larger gatherings."
        />
        <ul className="grid gap-3 sm:grid-cols-2">
          {banquetHighlights.map((h) => (
            <li key={h} className="flex items-start gap-3 rounded-xl border border-line bg-cream-deep/60 p-4 text-sm text-ink/85">
              <span className="mt-1 h-2 w-2 shrink-0 rotate-45 bg-gold" /> {h}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-ink py-20 text-cream">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading light eyebrow="Occasions" title="Functions we host" marathi="सर्व कार्यक्रमांसाठी" />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {events.map((e) => (
              <div key={e.title} className="rounded-2xl border border-line p-6 text-center transition hover:border-gold hover:bg-ink-soft">
                <p className="font-serif text-lg">{e.title}</p>
                <p className="mt-1 font-marathi text-sm text-gold">{e.marathi}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
        <SectionHeading eyebrow="Gallery" title="Inside the banquet hall" text="Tap any photo to view it full screen." />
        <div className="mt-14">
          <BanquetGallery images={banquetImages} />
        </div>
      </section>

      <section id="enquire" className="bg-cream-deep py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading
            center={false}
            eyebrow="Enquire"
            title="Check availability for your date"
            text="Share a few details and we'll get back to you with availability, packages and menu options."
          />
          <div className="rounded-2xl border border-line bg-cream p-6 shadow-xl sm:p-8">
            <EnquiryForm defaultEvent="Weddings & Receptions" />
          </div>
        </div>
      </section>
    </>
  );
}
