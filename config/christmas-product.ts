// =============================================================
// Christmas Digital Product Configuration — Single Source of Truth
// Route: /christmas-party-games
// =============================================================

/**
 * SuperProfile Checkout URL
 * -------------------------
 * Replace "[INSERT_MY_SUPERPROFILE_CHECKOUT_URL]" with your live SuperProfile
 * checkout URL (e.g., "https://superprofile.bio/vp/your-product-slug")
 * OR set NEXT_PUBLIC_SUPERPROFILE_CHRISTMAS_URL in your environment.
 *
 * Every purchase CTA on /christmas-party-games reads from this single value.
 */
export const SUPERPROFILE_CHECKOUT_URL =
  process.env.NEXT_PUBLIC_SUPERPROFILE_CHRISTMAS_URL?.trim() ||
  "[INSERT_MY_SUPERPROFILE_CHECKOUT_URL]";

export const christmasProductConfig = {
  slug: "/christmas-party-games",
  name: "The Great Christmas Game Night",
  subtitle: "50 Christmas Party Games for Unforgettable Holiday Gatherings",
  price: "$5.00",
  priceNumber: 5.0,
  currency: "USD",
  deliveryType: "Instant Digital Download",
  checkoutUrl: SUPERPROFILE_CHECKOUT_URL,
  supportEmail: "hello@bibekbhagat.dev",
  seo: {
    title: "50 Christmas Party Games Printable Bundle | Instant Download",
    description:
      "Make your holiday gathering unforgettable with 50 printable Christmas party games, trivia, puzzles, and activities. Download instantly for just $5.",
  },
} as const;

export const productAssetsManifest = {
  basePublicPath: "/products/christmas",
  coverFilename: "cover.png",
  previews: [
    {
      filename: "preview-03.jpg",
      title: "Sample Pages: Quiz, Word Search, Bingo & Charades",
      category: "Printable Pages",
      description:
        "Real printable game pages from the bundle, including The Ultimate Christmas Quiz, Word Search, 4-card Bingo, and Cut & Play Charades.",
      formatTag: "4 Sample Pages",
    },
    {
      filename: "preview-01.jpg",
      title: "Bundle Cover & Contents Overview",
      category: "Bundle Overview",
      description:
        "The Great Christmas Game Night cover and full activity lineup: trivia, word puzzles, bingo, charades, scavenger hunts, and host answer key.",
      formatTag: "US Letter + A4",
    },
    {
      filename: "preview-02.jpg",
      title: "50 Games Across 5 Activity Styles",
      category: "Activity Mix",
      description:
        "A varied mix of Trivia (6 themed quizzes), Puzzles, Party games, Hunts, and Creative activities—not just quiz questions.",
      formatTag: "50 Activities",
    },
    {
      filename: "preview-04.jpg",
      title: "US Letter, A4 & Host Answer Key Formats",
      category: "Format Previews",
      description:
        "Print-ready digital PDFs in both US Letter (8.5 × 11 in) and A4 (210 × 297 mm), plus a dedicated Host Answer Key.",
      formatTag: "US Letter & A4",
    },
    {
      filename: "preview-05.jpg",
      title: "Purchase, Download & Print Guide",
      category: "How It Works",
      description:
        "Three simple steps: complete checkout, receive instant access to your files, and print only the pages you need for your gathering.",
      formatTag: "Instant PDF",
    },
  ],
} as const;

export interface GameCategoryItem {
  id: string;
  title: string;
  description: string;
  iconKey:
    | "trivia"
    | "wordsearch"
    | "riddles"
    | "emoji"
    | "bingo"
    | "charades"
    | "pictionary"
    | "scavenger"
    | "memory"
    | "family";
}

export const gameCategories: GameCategoryItem[] = [
  {
    id: "christmas-trivia",
    title: "Christmas Trivia",
    description:
      "Festive holiday trivia rounds and themed quizzes covering traditions, songs, movies, and winter lore.",
    iconKey: "trivia",
  },
  {
    id: "word-puzzles",
    title: "Word Search & Word Puzzles",
    description:
      "Classic word searches, scrambles, and cozy pen-and-paper brain teasers for quiet moments or friendly races.",
    iconKey: "wordsearch",
  },
  {
    id: "christmas-riddles",
    title: "Christmas Riddles",
    description:
      "Clever holiday riddles that get kids, parents, and grandparents thinking and guessing together.",
    iconKey: "riddles",
  },
  {
    id: "emoji-challenges",
    title: "Emoji Challenges",
    description:
      "Decode Christmas carols, movies, and festive phrases from playful emoji clues.",
    iconKey: "emoji",
  },
  {
    id: "christmas-bingo",
    title: "Christmas Bingo",
    description:
      "Ready-to-print holiday bingo sheets made for easy setup around the living room or classroom.",
    iconKey: "bingo",
  },
  {
    id: "christmas-charades",
    title: "Christmas Charades",
    description:
      "Hilarious festive prompts to act out with teams—zero prep required once printed.",
    iconKey: "charades",
  },
  {
    id: "christmas-pictionary",
    title: "Christmas Pictionary",
    description:
      "Quick-draw holiday prompts that spark laughter across generations, whether you can draw or not.",
    iconKey: "pictionary",
  },
  {
    id: "scavenger-hunts",
    title: "Scavenger Hunts",
    description:
      "Festive hunt checklists that turn the house, party venue, or classroom into a playful search.",
    iconKey: "scavenger",
  },
  {
    id: "memory-challenges",
    title: "Memory Challenges",
    description:
      "Observation and recall games that test how closely guests pay attention under holiday cheer.",
    iconKey: "memory",
  },
  {
    id: "family-party-activities",
    title: "Family Party Activities",
    description:
      "Creative prompts, group challenges, and dinner-table icebreakers designed to include everyone.",
    iconKey: "family",
  },
];

export const bundleDeliverables = [
  "50 unique printable Christmas party games & activities",
  "US Letter printable PDF edition (8.5 × 11 in)",
  "A4 printable PDF edition (210 × 297 mm)",
  "Separate host answer guide PDFs for easy hosting",
  "Instant digital access after successful payment",
] as const;

export const problemPoints = [
  {
    title: "Mixed Ages, Different Interests",
    text: "Kids get restless, teens check their phones, and adults want something relaxed—finding activities everyone actually enjoys is tough.",
  },
  {
    title: "Hours Spent Searching & Formatting",
    text: "Piecing together random printable ideas from different sites leads to mismatched pages, missing rules, and missing answer keys.",
  },
  {
    title: "Last-Minute Hosting Stress",
    text: "Between cooking, decorating, and welcoming guests, you shouldn't have to invent party entertainment from scratch.",
  },
] as const;

export const solutionPoints = [
  {
    title: "50 Games Ready in One Bundle",
    text: "Trivia, word puzzles, Charades, Pictionary, Bingo, scavenger hunts, memory games, and creative challenges—all organized in one cohesive collection.",
  },
  {
    title: "Separate Host Answer Guides Included",
    text: "No awkward flipping or guessing. Dedicated host answer key PDFs let you run trivia, puzzles, and quizzes smoothly.",
  },
  {
    title: "Print Only What Fits Your Crowd",
    text: "Formatted for both US Letter and A4 paper so you can print specific favorites at home in minutes—for 4 guests or 40.",
  },
] as const;

export const howItWorksSteps = [
  {
    step: "01",
    title: "Purchase",
    description:
      "Complete your purchase securely through SuperProfile's hosted checkout.",
  },
  {
    step: "02",
    title: "Download",
    description:
      "Receive instant access to your digital product files after successful payment.",
  },
  {
    step: "03",
    title: "Print & Play",
    description:
      "Print your favorite games in US Letter or A4 and enjoy your Christmas gathering.",
  },
] as const;

export const audienceGroups = [
  {
    title: "Families",
    description:
      "Bring kids, parents, and grandparents around the same table with inclusive games everyone can play together.",
  },
  {
    title: "Friends",
    description:
      "Turn cozy holiday hangouts and Secret Santa nights into lively game nights full of laughs.",
  },
  {
    title: "Couples & Groups",
    description:
      "Easy icebreakers, trivia, and playful challenges for double dates, house parties, and small groups.",
  },
  {
    title: "Office Teams",
    description:
      "Ready-to-print activities for team Christmas lunches, breakroom fun, and year-end office parties.",
  },
  {
    title: "Teachers & Classrooms",
    description:
      "Clean, festive puzzles, riddles, bingo, and scavenger hunts for end-of-term classroom celebrations.",
  },
  {
    title: "Christmas Party Hosts",
    description:
      "Keep a complete stack of backup and headline games on hand so your gathering never hits a dull moment.",
  },
] as const;

export interface ChristmasFAQItem {
  question: string;
  answer: string;
}

export const christmasFaqItems: ChristmasFAQItem[] = [
  {
    question: "Is this a physical product?",
    answer:
      "No. The Great Christmas Game Night is an instant digital download. No physical book, cards, or printed materials will be shipped to you.",
  },
  {
    question: "How will I receive my games?",
    answer:
      "Once your payment is completed through SuperProfile's hosted checkout, you receive instant access to download the digital product files directly.",
  },
  {
    question: "What file formats are included?",
    answer:
      "Your download includes printable PDF files for the 50 Christmas party games along with separate host answer guide PDFs.",
  },
  {
    question: "Can I print the games at home?",
    answer:
      "Yes! The PDFs are designed for straightforward home printing or local print-shop printing. You can print as many copies as you need for your gathering.",
  },
  {
    question: "Is US Letter supported?",
    answer:
      "Yes. A dedicated US Letter (8.5 × 11 inches) printable PDF edition is included in your bundle.",
  },
  {
    question: "Is A4 supported?",
    answer:
      "Yes. A dedicated A4 (210 × 297 mm) printable PDF edition is also included so international printers can print cleanly without awkward scaling.",
  },
  {
    question: "Do I receive the answer guides?",
    answer:
      "Yes. Separate host answer key PDFs are included so the party host has all trivia, puzzle, riddle, and challenge answers ready at a glance.",
  },
  {
    question: "Can I use these games for my family Christmas party?",
    answer:
      "Absolutely! The bundle is made for family Christmas parties, friends' gatherings, Christmas dinner entertainment, office parties, and classroom celebrations.",
  },
];
