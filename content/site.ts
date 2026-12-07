/**
 * All page copy and content, typed.
 * The boutique carries one house: Cartier, Santos line.
 * Nothing unverified is invented: unknown specs publish as "On request".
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
  zoom?: number;
};

export type FooterColumn = { title: string; links: { label: string; href?: string }[] };

export type Headline = { lead: string; emphasis: string; tail: string };

const email = "magdyjacob0@gmail.com";

export const site = {
  brand: {
    name: "CADRAN",
    wordmark: "CADRAN",
    tagline: "Cartier, chosen with care.",
    blue: "#1F4BAA",
    blueSoft: "#4F7CE0",
    email,
    mailto: `mailto:${email}?subject=${encodeURIComponent("CADRAN — enquiry")}`,
    credit:
      "3D timepiece: “Reloj Sants Cantier” by Roberto Domínguez, CC BY 4.0, via Sketchfab.",
    affiliation:
      "CADRAN is an independent concept demo. It is not affiliated with, endorsed by, or authorised by Cartier.",
  },

  nav: [
    { href: "#collection", label: "Collection" },
    { href: "#story", label: "The Boutique" },
    { href: "#featured", label: "Featured" },
    { href: "#contact", label: "Contact" },
  ] as NavLink[],
  navCta: "Book an appointment",

  hero: {
    eyebrow: "A boutique for Cartier",
    headline: { lead: "Make Every", emphasis: "Second", tail: "Count." } as Headline,
    body:
      "CADRAN carries Cartier Santos timepieces: the square case, the exposed screws, the integrated bracelet. A narrow selection, looked at closely.",
    primaryCta: { label: "Explore the Collection", href: "#collection" },
    secondaryCta: { label: "Our Approach", href: "#story" },
    footnote: "An independent boutique for Cartier pieces",
    scrollCue: "Scroll to explore",
    strip: ["Cartier Santos", "Steel, Gold, Two-Tone", "By Appointment"],
  },

  highlights: {
    eyebrow: "The art of time",
    headline: { lead: "More Than a Watch.", emphasis: "A Mark", tail: "of Your Story." } as Headline,
    body:
      "A Santos is recognised across a room: the square bezel with its visible screws, Roman numerals, blued hands. We keep the selection narrow so each piece gets the attention it deserves.",
    items: [
      {
        no: "01",
        title: "One House",
        body: "We carry Cartier and nothing else. A short list, chosen rather than stocked.",
      },
      {
        no: "02",
        title: "The Santos Line",
        body: "The square case, the exposed screws, the bracelet that runs straight into the case. Steel, gold, two-tone.",
      },
      {
        no: "03",
        title: "Finish and Proportion",
        body: "Dial, bezel, bracelet taper. The details we look at before a piece reaches the window.",
      },
      {
        no: "04",
        title: "By Appointment",
        body: "Try a piece, compare metals and sizes, take your time. Enquiries are answered personally.",
      },
    ] as Highlight[],
  },

  story: {
    eyebrow: "Built around the details",
    headline: { lead: "Where Precision Meets", emphasis: "Personal", tail: "Style." } as Headline,
    paragraphs: [
      "CADRAN is a small boutique with a deliberately short list: Cartier Santos, in the metals and sizes we would wear ourselves.",
      "This site is a concept demo. The watch you see is a 3D model, not a product page: one Cartier Santos rendered in real time and turned as you scroll, so you can look at the case and the bracelet the way you would in the hand.",
    ],
    details: ["Cartier Santos", "Steel and Gold", "Integrated Bracelet", "By Appointment"],
  },

  featured: {
    eyebrow: "The featured timepiece",
    productName: "Santos de Cartier",
    headline: "An Icon in Every Detail.",
    body:
      "A square case with exposed screws, a black dial with Roman numerals, blued steel hands, an integrated two-tone bracelet. The Santos has carried the same signature for more than a century and still reads as modern on the wrist. The piece shown here is a real-time 3D model.",
    image: "/images/renders/render-hero.png",
    specs: [
      { label: "Case", value: "Two-tone steel and gold, square" },
      { label: "Dial", value: "Black, Roman numerals, blued steel hands" },
      { label: "Bracelet", value: "Integrated steel and gold" },
      { label: "Movement", value: "On request" },
      { label: "Water resistance", value: "On request" },
    ] as Spec[],
    cta: { label: "See It From Every Angle", href: "#collection" },
    viewer: {
      hint: "Drag to turn the piece. Tap a point to read about it.",
      hotspots: [
        {
          id: "dial",
          label: "The dial",
          pos: [0, -0.22, 0.3] as [number, number, number],
          body: "Black dial with Roman numerals, a printed Cartier signature and an AUTOMATIC line. The date sits at six.",
        },
        {
          id: "hands",
          label: "The hands",
          pos: [0.05, 0.13, 0.32] as [number, number, number],
          body: "Blued steel hour and minute hands with a slim seconds hand. The blue this whole page is built on was sampled from them.",
        },
        {
          id: "bracelet",
          label: "The bracelet",
          pos: [0, -0.92, 0.06] as [number, number, number],
          body: "Integrated bracelet: brushed steel links with gold screws, running straight into the case with no visible lugs.",
        },
        {
          id: "crown",
          label: "The crown",
          pos: [0.52, 0, 0.03] as [number, number, number],
          body: "Fluted crown at three o'clock, finished with a blue cabochon.",
        },
      ],
    },
    note: "One piece, four views, further down.",
  },

  collection: {
    eyebrow: "One piece, four views",
    headline: "The Same Watch, From Every Angle.",
    body:
      "This build ships one 3D timepiece, a Cartier Santos. The four cards below are that single watch from four angles, dial, case, bracelet and case back, not four different models.",
    items: [
      {
        no: "01",
        name: "The Dial",
        zoom: 1.55,
        body: "Blued steel hands over a black dial with Roman numerals, inside a square case.",
        detail: "Details on request",
        image: "/images/renders/render-front.png",
        tint: "from-[#0b2450] to-[#040a16]",
      },
      {
        no: "02",
        name: "The Case",
        zoom: 1.0,
        body: "Two-tone steel and gold, with the visible screws of the square case running through the bezel.",
        detail: "Details on request",
        image: "/images/renders/render-detail.png",
        tint: "from-[#123162] to-[#061227]",
      },
      {
        no: "03",
        name: "The Bracelet",
        zoom: 1.5,
        body: "Integrated steel links with gold screws, tapering into the case with no visible lugs.",
        detail: "Details on request",
        image: "/images/renders/render-side.png",
        tint: "from-[#0e2a57] to-[#050e1f]",
      },
      {
        no: "04",
        name: "The Case Back",
        zoom: 1.28,
        body: "Screwed case back carrying the maker's engraving and the water-resistance marking.",
        detail: "Details on request",
        image: "/images/renders/render-back.png",
        tint: "from-[#132f5f] to-[#071429]",
      },
    ] as CollectionItem[],
    cardCta: "View details",
    dialog: {
      pieceLabel: "Cartier Santos, view",
      specsLabel: "Specifications",
      enquire: "Enquire about this piece",
    },
  },

  footer: {
    newsletter: {
      eyebrow: "A little more about time",
      heading:
        "Sign up for boutique updates, new arrivals, and notes on the pieces we carry.",
      placeholder: "Your email address",
      button: "Subscribe",
      idleNote: "No noise. A note when there is something worth reading.",
      errorNote: "Please enter a valid email address.",
      successNote: "You're on the list. This demo build is not connected to a mailing service yet.",
    },
    description:
      "An independent boutique for Cartier Santos timepieces, chosen with care and presented in detail.",
    columns: [
      {
        title: "Collection",
        links: [
          { label: "Santos de Cartier", href: "#collection" },
          { label: "The Four Views", href: "#collection" },
          { label: "The Featured Piece", href: "#featured" },
          { label: "Enquire", href: `mailto:${email}` },
        ],
      },
      {
        title: "Boutique",
        links: [
          { label: "Our Approach", href: "#story" },
          { label: "Finish and Proportion", href: "#story" },
          { label: "Book an Appointment", href: `mailto:${email}` },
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
