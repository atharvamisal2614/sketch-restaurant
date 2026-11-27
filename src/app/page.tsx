import Image from "next/image";
import Link from "next/link";
import Icon from "@/components/Icon";
import SectionHeading from "@/components/SectionHeading";
import { banquetImages, events, features, mapEmbedSrc, mapLink, restaurantImages, reviewSnippets, site } from "@/data/site";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink">
        <Image
          src="/images/restaurant/exterior-arches.webp"
          alt="Sketch Family Restro & Bar — red-brick arches lit up at night"
          fill
          preload
          sizes="100vw"
          className="slowzoom object-cover object-[50%_45%] opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/20" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-20 pt-40 sm:px-8 sm:pb-28">
          <p className="eyebrow rise flex flex-wrap items-center gap-3">
            <span>Charholi · Near Alandi</span>
            <span className="rounded-full border border-gold/50 px-3 py-1 tracking-[0.15em] normal-case">
              ★ {site.rating} · {site.reviews} Google reviews
            </span>
          </p>
          <h1 className="rise mt-5 max-w-4xl font-serif text-5xl leading-[1.05] text-cream sm:text-7xl" style={{ animationDelay: "120ms" }}>
            Dine, celebrate &amp; <em className="text-gold not-italic">make memories</em> under one roof.
          </h1>
          <p className="rise mt-5 font-marathi text-xl text-gold-soft" style={{ animationDelay: "240ms" }}>
            {site.marathiTagline}
          </p>
          <p className="rise mt-4 max-w-xl text-cream/75" style={{ animationDelay: "320ms" }}>
            {site.tagline} — a family restaurant, two bar sections, a kids play area, a party lawn and an elegant AC banquet hall.
          </p>
          <div className="rise mt-9 flex flex-wrap gap-4" style={{ animationDelay: "420ms" }}>
            <Link href="/banquet" className="rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-ink transition hover:bg-gold-soft">
              Explore the Banquet Hall
            </Link>
            <a href={site.phoneHref} className="rounded-full border border-cream/40 px-7 py-3.5 text-sm text-cream transition hover:border-gold hover:text-gold">
              Book a Table
            </a>
          </div>
        </div>
      </section>

      {/* INTRO STRIP */}
      <section className="brick-bg border-b border-line text-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-5 sm:px-8 md:grid-cols-4">
          {[
            ["2", "Bar sections"],
            ["AC", "Family dining"],
            ["Lawn", "Open-air parties"],
            ["Banquet", "Fully air-conditioned"],
          ].map(([big, small]) => (
            <div key={small} className="py-8 text-center">
              <p className="font-serif text-3xl text-gold-soft">{big}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-cream/75">{small}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2">
        <div className="relative">
          <div className="arch relative aspect-[4/5] overflow-hidden">
            <Image src="/images/restaurant/family-dining.webp" alt="Family dining hall with round brick windows" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden w-48 overflow-hidden rounded-xl border-4 border-cream shadow-2xl sm:block md:w-56">
            <Image src="/images/restaurant/entrance.webp" alt="Sketch entrance" width={600} height={800} className="aspect-[3/4] object-cover" />
          </div>
        </div>
        <div>
          <SectionHeading
            center={false}
            eyebrow="Welcome to Sketch"
            title="The biggest family restaurant near Alandi"
            marathi="सर्वात मोठं, सर्वात चांगलं"
            text="Red-brick arches, warm lights and a menu loved by thousands of guests — Sketch is built for every kind of outing — a quiet family dinner, an evening at the bar with friends, a birthday with the kids, or a grand function for hundreds of guests. With separate sections for each, everyone gets the space and comfort they deserve."
          />
          <ul className="mt-8 grid grid-cols-2 gap-3 text-sm text-ink/80">
            {["Upper & lower bar", "Family AC section", "Kids play area", "Open party space", "Party lawn", "AC banquet hall"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section id="experiences" className="scroll-mt-20 bg-cream-deep py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Experiences"
            title="Spaces for every mood"
            marathi="प्रत्येक प्रसंगासाठी खास जागा"
            text="From casual dining to grand celebrations — explore what makes Sketch special."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <article
                key={f.key}
                className="group relative overflow-hidden rounded-2xl border border-line bg-cream transition duration-500 hover:-translate-y-1 hover:bg-ink hover:shadow-2xl"
              >
                <div className="relative h-48 overflow-hidden">
                  {f.image ? (
                    <Image src={f.image} alt={f.title} fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  ) : (
                    <div className="brick-bg absolute inset-0" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
                  <div className="absolute bottom-4 left-6 flex h-12 w-12 items-center justify-center rounded-full border border-gold/60 bg-ink/60 text-gold backdrop-blur transition group-hover:bg-gold group-hover:text-ink">
                    <Icon name={f.icon} className="h-6 w-6" />
                  </div>
                </div>
                <div className="p-6 pt-5">
                <h3 className="font-serif text-2xl text-ink transition group-hover:text-cream">{f.title}</h3>
                <p className="mt-1 font-marathi text-gold">{f.marathi}</p>
                <p className="mt-4 text-sm leading-relaxed text-muted transition group-hover:text-cream/70">{f.text}</p>
                {f.key === "banquet" && (
                  <Link href="/banquet" className="mt-5 inline-block text-sm text-gold underline-offset-4 hover:underline">
                    View banquet hall →
                  </Link>
                )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BANQUET PREVIEW */}
      <section className="relative overflow-hidden bg-ink py-24 text-cream">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <SectionHeading
              light
              center={false}
              eyebrow="AC Banquet Hall"
              title="Celebrate every occasion in style"
              marathi="बँक्वेट हॉलमध्ये सर्व कार्यक्रम"
              text="Our air-conditioned banquet hall features crystal chandeliers, elegant arched walls, a raised stage with a floral backdrop and dedicated buffet counters — ready for weddings, receptions, birthdays and every family function."
            />
            <div className="mt-8 flex flex-wrap gap-2">
              {events.slice(0, 6).map((e) => (
                <span key={e.title} className="rounded-full border border-line px-4 py-1.5 text-xs text-cream/80">
                  {e.title}
                </span>
              ))}
            </div>
            <Link href="/banquet" className="mt-10 inline-block rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-ink transition hover:bg-gold-soft">
              See the full banquet gallery
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {banquetImages.slice(0, 6).map((img, i) => (
              <Link
                href="/banquet"
                key={img.src}
                className={`group relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2 row-span-2" : ""}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={900}
                  height={1200}
                  sizes="(min-width:1024px) 30vw, 50vw"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* RESTAURANT GALLERY + REVIEWS */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Food · Bar · Ambience"
            title="A taste of Sketch"
            marathi="चव, वातावरण आणि आदरातिथ्य"
            text="Tandoor, biryani, sizzlers, Chinese and continental favourites — paired with signature cocktails and a warm, glowing ambience."
          />
          <div className="mt-14 grid auto-rows-[160px] grid-cols-2 gap-3 sm:auto-rows-[200px] sm:gap-4 md:grid-cols-4">
            {restaurantImages.map((img, i) => (
              <div
                key={img.src}
                className={`group relative overflow-hidden rounded-xl ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 2 || i === 4 ? "row-span-2" : ""}`}
              >
                <Image src={img.src} alt={img.alt} fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-3 text-xs text-cream opacity-0 transition group-hover:opacity-100">
                  {img.alt}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {reviewSnippets.map((q) => (
              <figure key={q} className="rounded-2xl border border-line bg-cream-deep/60 p-7">
                <p className="text-gold">★★★★★</p>
                <blockquote className="mt-3 font-serif text-lg leading-snug text-ink">“{q}”</blockquote>
                <figcaption className="mt-4 text-xs uppercase tracking-[0.2em] text-muted">Google review</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted">
            Rated <span className="font-semibold text-ink">{site.rating}★</span> from {site.reviews} reviews on Google Maps
          </p>
        </div>
      </section>

      {/* LOCATION */}
      <section id="location" className="scroll-mt-20 py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <SectionHeading
              center={false}
              eyebrow="Find us"
              title="Just minutes from Alandi"
              marathi="आळंदीपासून अगदी जवळ"
              text="Easy to reach from Alandi and nearby areas of Pune — perfect for family outings after darshan, weekend dinners and big celebrations."
            />
            <dl className="mt-8 space-y-4 text-sm">
              <div><dt className="eyebrow">Address</dt><dd className="mt-1 text-ink/80">{site.address}</dd></div>
              <div><dt className="eyebrow">Hours</dt><dd className="mt-1 text-ink/80">{site.hours}</dd></div>
              <div>
                <dt className="eyebrow">Call</dt>
                <dd className="mt-1 text-ink/80">
                  <a href={site.phoneHref} className="hover:text-gold">{site.phone}</a> ·{" "}
                  <a href={site.phoneAltHref} className="hover:text-gold">{site.phoneAlt}</a>
                </dd>
              </div>
            </dl>
            <a href={mapLink} target="_blank" rel="noreferrer" className="mt-8 inline-block rounded-full border border-ink px-6 py-3 text-sm transition hover:bg-ink hover:text-cream">
              Open in Google Maps →
            </a>
          </div>
          <div className="overflow-hidden rounded-2xl border border-line shadow-xl">
            <iframe title="Sketch Restaurant location" src={mapEmbedSrc} className="h-[420px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-ink">
        <Image src="/images/restaurant/night-facade.webp" alt="" fill sizes="100vw" className="object-cover opacity-30" />
        <div className="relative mx-auto max-w-3xl px-5 py-24 text-center">
          <p className="eyebrow">Plan your celebration</p>
          <h2 className="mt-4 font-serif text-4xl text-cream sm:text-5xl">Have an event coming up?</h2>
          <p className="mt-4 text-cream/70">Tell us the date and guest count — we&apos;ll help you plan the hall, lawn, menu and decor.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link href="/contact" className="rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-ink hover:bg-gold-soft">Send an enquiry</Link>
            <a href={site.phoneHref} className="rounded-full border border-cream/40 px-7 py-3.5 text-sm text-cream hover:border-gold hover:text-gold">Call {site.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
