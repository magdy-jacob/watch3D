/**
 * All page copy and content, typed.
 * Source: the client's copy deck (luxury_watch_website_copy.txt).
 * Bracketed placeholders from the deck are intentionally NOT invented here:
 * anything unverified is published as "On request" / "Details on request".
 */

export type NavLink = { href: string; label: string };

export type Highlight = { no: string; title: string; body: string };

export type Spec = { label: string; value: string };

export type CollectionItem = {
  no: string;
  name: string;
  body: string;
  detail: string;
  image: string;
  tint: string;
};

export type FooterColumn = { title: string; links: { label: string; href?: string }[] };

export type Headline = { lead: string; emphasis: string; tail: string };

const email = "magdyjacob0@gmail.com";

export const site = {
  brand: {
    name: "CADRAN",
    wordmark: "CADRAN",
    tagline: "Time, thoughtfully chosen.",
    blue: "#1F4BAA",
    blueSoft: "#4F7CE0",
    email,
    mailto: `mailto:${email}?subject=${encodeURIComponent("CADRAN — enquiry")}`,
    credit:
      "3D timepiece: “Reloj Sants Cantier” by Roberto Domínguez, CC BY 4.0, via Sketchfab.",
  },

  nav: [
    { href: "#collection", label: "Collection" },
    { href: "#story", label: "The Maison" },
    { href: "#featured", label: "Featured" },
    { href: "#contact", label: "Contact" },
  ] as NavLink[],
  navCta: "Book an appointment",

  hero: {
    eyebrow: "Timeless by design",
    headline: { lead: "Make Every", emphasis: "Second", tail: "Count." } as Headline,
    body:
      "Discover watches that bring together considered design, enduring style, and the art of precision. Find the timepiece that feels unmistakably yours.",
    primaryCta: { label: "Explore the Collection", href: "#collection" },
    secondaryCta: { label: "Discover Our Story", href: "#story" },
    footnote: "A considered selection for every moment that matters",
    scrollCue: "Scroll to explore",
    strip: ["Curated Selection", "Craftsmanship", "Timeless Style"],
  },

  highlights: {
    eyebrow: "The art of time",
    headline: { lead: "More Than a Watch.", emphasis: "A Mark", tail: "of Your Story." } as Headline,
    body:
      "The right watch does more than tell time. It reflects your character, complements your style, and stays with you through the moments worth remembering.",
    items: [
      {
        no: "01",
        title: "Curated Selection",
        body: "Distinctive timepieces chosen for their design, character, and lasting appeal.",
      },
      {
        no: "02",
        title: "Craftsmanship",
        body: "Thoughtful details, carefully considered materials, and a commitment to quality.",
      },
      {
        no: "03",
        title: "Timeless Style",
        body: "From understated classics to confident statement pieces, a watch for your own point of view.",
      },
      {
        no: "04",
        title: "Personal Choice",
        body: "Explore different silhouettes, finishes, and styles to find the one that feels right.",
      },
    ] as Highlight[],
  },

  story: {
    eyebrow: "Built around the details",
    headline: { lead: "Where Precision Meets", emphasis: "Personal", tail: "Style." } as Headline,
    paragraphs: [
      "We believe a great watch is a balance of form, function, and feeling. Every detail matters, from the shape of the case to the finish of the dial and the way the bracelet sits on your wrist.",
      "Our approach is simple: celebrate thoughtful design, appreciate enduring craftsmanship, and make discovering your next timepiece an experience worth taking your time over.",
    ],
    details: ["Considered Design", "Refined Details", "Lasting Character", "Made to Be Worn"],
  },

  featured: {
    eyebrow: "The featured timepiece",
    productName: "The Signature Automatic",
    headline: "An Icon in Every Detail.",
    body:
      "A confident expression of classic watch design. A balanced dial, a refined case, and a versatile profile come together in a timepiece made to move effortlessly between everyday moments and special occasions.",
    image: "/images/renders/render-hero.png",
    specs: [
      { label: "Case", value: "Two-tone steel and gold, square" },
      { label: "Dial", value: "Blued hands, Roman numerals" },
      { label: "Bracelet", value: "Integrated steel" },
      { label: "Movement", value: "On request" },
      { label: "Water resistance", value: "On request" },
    ] as Spec[],
    cta: { label: "Discover This Watch", href: "#collection" },
    note: "Explore the details that make it yours.",
  },

  collection: {
    eyebrow: "Find your signature",
    headline: "A Collection for Every Point of View.",
    body:
      "From timeless essentials to bold contemporary designs, explore a selection of watches chosen to suit different styles, occasions, and ways of life.",
    items: [
      {
        no: "01",
        name: "The Classic",
        body: "Clean lines and an understated dial for effortless everyday elegance.",
        detail: "Details on request",
        image: "/images/renders/render-3q.png",
        tint: "from-[#0b2450] to-[#040a16]",
      },
      {
        no: "02",
        name: "The Diver",
        body: "A bold, sport-inspired design with a confident presence and purposeful details.",
        detail: "Details on request",
        image: "/images/renders/render-front.png",
        tint: "from-[#123162] to-[#061227]",
      },
      {
        no: "03",
        name: "The Chronograph",
        body: "A dynamic dial and technical character for those who appreciate detail.",
        detail: "Details on request",
        image: "/images/renders/render-detail.png",
        tint: "from-[#0e2a57] to-[#050e1f]",
      },
      {
        no: "04",
        name: "The Minimalist",
        body: "A refined silhouette that proves great style never needs to be complicated.",
        detail: "Details on request",
        image: "/images/renders/render-back.png",
        tint: "from-[#132f5f] to-[#071429]",
      },
    ] as CollectionItem[],
    cardCta: "View details",
    dialog: {
      pieceLabel: "Piece",
      specsLabel: "Specifications",
      priceLabel: "Price",
      priceValue: "On request",
      availabilityLabel: "Availability",
      availabilityValue: "By appointment",
      enquire: "Enquire about this piece",
    },
  },

  footer: {
    newsletter: {
      eyebrow: "A little more about time",
      heading:
        "Sign up for collection updates, new arrivals, and stories from the world of watches.",
      placeholder: "Your email address",
      button: "Subscribe",
      idleNote: "No noise. A note when there is something worth reading.",
      errorNote: "Please enter a valid email address.",
      successNote: "You're on the list. This demo build is not connected to a mailing service yet.",
    },
    description:
      "A considered destination for discovering watches with enduring design, distinctive character, and a sense of personal style.",
    columns: [
      {
        title: "Collection",
        links: [
          { label: "All Watches", href: "#collection" },
          { label: "Classic Watches", href: "#collection" },
          { label: "Sport Watches", href: "#collection" },
          { label: "Dress Watches", href: "#collection" },
          { label: "New Arrivals", href: "#collection" },
        ],
      },
      {
        title: "Explore",
        links: [
          { label: "Our Story", href: "#story" },
          { label: "Design & Craft", href: "#story" },
          { label: "The Featured Piece", href: "#featured" },
          { label: "Contact", href: `mailto:${email}` },
        ],
      },
      {
        title: "Customer Care",
        links: [
          { label: "Frequently Asked Questions" },
          { label: "Shipping & Delivery" },
          { label: "Returns & Exchanges" },
          { label: "Care Guide" },
        ],
      },
      {
        title: "Legal",
        links: [
          { label: "Privacy Policy" },
          { label: "Terms & Conditions" },
          { label: "Cookie Policy" },
        ],
      },
    ] as FooterColumn[],
    comingSoonTitle: "Not part of this demo build yet",
    closing: "Wear what matters. Make every moment count.",
    copyright: "© 2026 CADRAN. All rights reserved.",
  },
};

export type Site = typeof site;
