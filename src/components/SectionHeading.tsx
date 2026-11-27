export default function SectionHeading({
  eyebrow,
  title,
  marathi,
  text,
  light = false,
  center = true,
}: {
  eyebrow: string;
  title: string;
  marathi?: string;
  text?: string;
  light?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`${center ? "mx-auto text-center items-center" : "items-start"} flex max-w-2xl flex-col`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`mt-4 font-serif text-4xl leading-tight sm:text-5xl ${light ? "text-cream" : "text-ink"}`}>{title}</h2>
      {marathi && <p className="mt-2 font-marathi text-lg text-gold">{marathi}</p>}
      <div className="gold-rule mt-6" />
      {text && <p className={`mt-6 leading-relaxed ${light ? "text-cream/70" : "text-muted"}`}>{text}</p>}
    </div>
  );
}
