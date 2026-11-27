import Link from "next/link";
import { mapLink, site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/75">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-serif text-3xl text-cream">
            Sketch<span className="text-gold">.</span>
          </p>
          <p className="mt-2 font-marathi text-gold-soft">{site.marathiTagline}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed">{site.description}</p>
        </div>
        <div>
          <p className="eyebrow mb-4">Explore</p>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-gold" href="/">Home</Link></li>
            <li><Link className="hover:text-gold" href="/#experiences">Experiences</Link></li>
            <li><Link className="hover:text-gold" href="/banquet">Banquet Hall</Link></li>
            <li><Link className="hover:text-gold" href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Visit</p>
          <ul className="space-y-2 text-sm">
            <li>{site.address}</li>
            <li>{site.hours}</li>
            <li><a className="hover:text-gold" href={site.phoneHref}>{site.phone}</a> · <a className="hover:text-gold" href={site.phoneAltHref}>{site.phoneAlt}</a></li>
            <li><a className="hover:text-gold" href={mapLink} target="_blank" rel="noreferrer">Get directions →</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-cream/50">
        © {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
