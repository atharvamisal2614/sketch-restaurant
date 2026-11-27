// Central place for all business details (from the Google Maps listing).

export const site = {
  name: "Sketch Family Restro & Bar",
  shortName: "Sketch",
  tagline: "Family Restro · Bar · Banquets · Lawn",
  marathiTagline: "आळंदीजवळील सर्वात मोठं, सर्वात चांगलं रेस्टॉरंट",
  description:
    "One of the biggest family restaurants near Alandi — upper & lower bar sections, a family AC dining hall, a kids play area, open party space, a party lawn and a fully air-conditioned banquet hall for every celebration.",
  phone: "077964 00400",
  phoneHref: "tel:+917796400400",
  phoneAlt: "83909 04949",
  phoneAltHref: "tel:+918390904949",
  whatsapp: "917796400400", // TODO: confirm which number is on WhatsApp
  address: "Sr No. 139/1, near Spring Valley Society, Wadmukhwadi, Charholi Bk, Pimpri-Chinchwad, Maharashtra 412105",
  shortAddress: "Wadmukhwadi, Charholi Bk · near Alandi",
  hours: "Open daily · till 11:30 PM",
  rating: "4.5",
  reviews: "2,287",
  lat: 18.6494272,
  lng: 73.8773713,
};

export const mapEmbedSrc = `https://www.google.com/maps?q=${encodeURIComponent("Sketch Family Restro & Bar")}%40${site.lat},${site.lng}&z=16&output=embed`;
export const mapLink = "https://maps.app.goo.gl/6nbYbvcbQygKLNnq6";

export type Feature = {
  key: string;
  title: string;
  marathi: string;
  text: string;
  icon: "bar" | "family" | "kids" | "party" | "lawn" | "banquet";
  image?: string;
};

export const features: Feature[] = [
  {
    key: "bar",
    title: "Upper & Lower Bar",
    marathi: "वरती व खाली बार सेक्शन",
    text: "Two separate bar sections across both floors — relaxed seating, chilled drinks and great starters.",
    icon: "bar",
    image: "/images/restaurant/bar-party-floor.webp",
  },
  {
    key: "family",
    title: "Family AC Section",
    marathi: "फॅमिली एसी सेक्शन",
    text: "A calm, fully air-conditioned dining hall made for families, with comfortable seating and quick service.",
    icon: "family",
    image: "/images/restaurant/family-dining.webp",
  },
  {
    key: "kids",
    title: "Kids Play Area",
    marathi: "किड्स प्ले एरिया",
    text: "A dedicated play zone so little ones stay busy and happy while the grown-ups enjoy their meal.",
    icon: "kids",
  },
  {
    key: "party",
    title: "Open Party Space",
    marathi: "सर्व पार्टीसाठी फ्री स्पेस",
    text: "Generous open space for get-togethers, office parties and group celebrations of any size.",
    icon: "party",
    image: "/images/restaurant/night-facade.webp",
  },
  {
    key: "lawn",
    title: "Party Lawn",
    marathi: "पार्टी लॉन",
    text: "A green open-air lawn for evening functions, receptions and outdoor celebrations.",
    icon: "lawn",
  },
  {
    key: "banquet",
    title: "AC Banquet Hall",
    marathi: "एसी बँक्वेट हॉल",
    text: "An elegant air-conditioned banquet hall with chandeliers, stage and buffet setup for every kind of function.",
    icon: "banquet",
    image: "/images/banquet/banquet-05.webp",
  },
];

export const events = [
  { title: "Weddings & Receptions", marathi: "लग्न व रिसेप्शन" },
  { title: "Engagements", marathi: "साखरपुडा" },
  { title: "Birthday Parties", marathi: "वाढदिवस" },
  { title: "Baby Showers", marathi: "डोहाळे जेवण" },
  { title: "Naming Ceremonies", marathi: "बारसे" },
  { title: "Corporate Meets", marathi: "कॉर्पोरेट मीटिंग" },
  { title: "Anniversaries", marathi: "वर्धापन दिन" },
  { title: "Get-togethers", marathi: "स्नेहमेळावा" },
];

const b = (n: number) => `/images/banquet/banquet-${String(n).padStart(2, "0")}.webp`;

export const banquetImages = [
  { src: b(5), alt: "Full view of the AC banquet hall with theatre seating" },
  { src: b(13), alt: "Stage with green floral backdrop" },
  { src: b(1), alt: "Seating rows with black and gold chair covers" },
  { src: b(6), alt: "Ceiling with crystal chandeliers and cove lighting" },
  { src: b(14), alt: "Banquet hall view towards the stage" },
  { src: b(2), alt: "Guest seating and buffet counter" },
  { src: b(12), alt: "Stage set up for a function" },
  { src: b(8), alt: "Elegant arched walls of the hall" },
  { src: b(10), alt: "Buffet counter with chafing dishes" },
  { src: b(3), alt: "Seating arrangement near the entrance" },
  { src: b(7), alt: "Chandeliers along the hall ceiling" },
  { src: b(9), alt: "Buffet service area" },
  { src: b(4), alt: "Chairs arranged for a ceremony" },
];

export const banquetHighlights = [
  "Fully air-conditioned hall",
  "Crystal chandeliers & cove lighting",
  "Raised stage with floral backdrop",
  "Theatre, round-table or buffet layouts",
  "In-house catering & buffet counters",
  "Sound system ready",
  "Lawn & open space for larger guest lists",
  "Just minutes from Alandi",
];

const r = (n: string) => `/images/restaurant/${n}.webp`;

export const restaurantImages = [
  { src: r("exterior-arches"), alt: "Red-brick arched windows lit up at night" },
  { src: r("family-dining"), alt: "Family dining hall with round brick windows" },
  { src: r("bar-cocktails"), alt: "Signature cocktails at the bar" },
  { src: r("bar-party-floor"), alt: "Bar and party floor with neon lights" },
  { src: r("food-noodles-rice"), alt: "Hakka noodles and fried rice" },
  { src: r("entrance"), alt: "Warm welcome at the Sketch entrance" },
  { src: r("sizzler"), alt: "Sizzling sizzler platter" },
  { src: r("signboard-night"), alt: "Sketch Family Restro & Bar signboard" },
];

// Short snippets from the Google Maps review summary.
export const reviewSnippets = [
  "Crowd free location, adequate parking, tasty food, nice ambiance, good service.",
  "Unique ambience, food quality tasty, fast services — all the staff are good.",
  "A place for people who love to eat good continental food.",
];
