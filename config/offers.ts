// =============================================================
// New Year promotional offer creatives configuration
// =============================================================

export interface OfferCreative {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  whatsappMessage: string;
}

export const newYearOfferConfig = {
  eyebrow: "New Year Limited-Time Offer · Valid Till 31 December 2026",
  heading: "Up to 80% OFF — Websites Starting at ₹2,999",
  subheading:
    "Book before 31 December 2026 to lock special New Year launch pricing instead of our standard ₹14,999 Starter rate.",
  deadlineLabel: "Book Before 31 December 2026",
  offerPrice: "₹2,999",
  originalPrice: "₹14,999",
  discountLabel: "Up to 80% OFF",
} as const;

export const offerCreatives: OfferCreative[] = [
  {
    id: "new-year-special",
    badge: "New Year Launch",
    title: "Mobile-First, Fast Delivery & SEO Ready",
    subtitle:
      "Modern, responsive website with fast turnaround, on-page SEO foundations, and ongoing support options.",
    image: "/images/offers/new-year-website-offer.jpg",
    imageAlt:
      "New Year Website Offer — modern and professional business website starting at ₹2,999 (up to 80% off ₹14,999), book before 31 December 2026",
    ctaLabel: "Book Before Dec 31",
    whatsappMessage:
      "Hi Bibek, I'd like to claim the New Year Website Offer starting at ₹2,999 before 31 December 2026.",
  },
  {
    id: "turn-business-online",
    badge: "All Business Types",
    title: "Business, E-commerce & Custom Sites",
    subtitle:
      "Whether you run a local service, clinic, D2C store, or portfolio — launch online directly with Bibek Bhagat.",
    image: "/images/offers/turn-business-online-offer.jpg",
    imageAlt:
      "Turn Your Business Online with Bibek Bhagat Web Development — business, e-commerce, portfolio, and custom web solutions starting at ₹2,999",
    ctaLabel: "Discuss My Website",
    whatsappMessage:
      "Hi Bibek, I saw the Turn Your Business Online New Year offer (starting at ₹2,999) and want to discuss a website for my business.",
  },
  {
    id: "whatsapp-upgrade",
    badge: "WhatsApp → Website",
    title: "Upgrade From WhatsApp-Only Enquiries",
    subtitle:
      "Stop answering the same product, service, and delivery questions manually — showcase everything professionally.",
    image: "/images/offers/whatsapp-to-website-offer.jpg",
    imageAlt:
      "Still taking business enquiries only through WhatsApp? Get your own business website starting at ₹2,999 (up to 80% off ₹14,999) before 31 December 2026",
    ctaLabel: "Claim ₹2,999 Offer",
    whatsappMessage:
      "Hi Bibek, I'm taking enquiries on WhatsApp and want to book my business website under the ₹2,999 New Year offer (before 31 Dec 2026).",
  },
];
