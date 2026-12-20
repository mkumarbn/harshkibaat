export type BookEdition = {
  language: "Hindi" | "English";
  title: string;
  cover: string;
  width: number;
  height: number;
  buyUrl: string;
  /** The image is a 3D book mock-up with its own shadow, not a flat cover. */
  mockup?: boolean;
};

export type Book = {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  highlight: string;
  accent: "saffron" | "navy";
  editions: BookEdition[];
};

// Facts come from the channel biography and the covers supplied by the client
// (originals in ../Extra/Book*.jpeg). Buy links search Amazon India until the
// client provides the exact product pages.
export const books: Book[] = [
  {
    id: "hindutva-ki-hattrick",
    title: "Hindutva Ki Hattrick",
    subtitle: "Verdict 2024 · जनादेश 2024",
    summary: "Harsh Kumar's analysis of the 2024 Lok Sabha elections. It remained an Amazon bestseller for several months and is still among its top 20 books.",
    highlight: "Amazon bestseller",
    accent: "saffron",
    editions: [
      {
        language: "Hindi",
        title: "हिंदुत्व की हैट्रिक",
        cover: "/books/hindutva-ki-hattrick-hindi.jpg",
        width: 1068,
        height: 1456,
        mockup: true,
        buyUrl: "https://www.amazon.in/s?k=%E0%A4%B9%E0%A4%BF%E0%A4%82%E0%A4%A6%E0%A5%81%E0%A4%A4%E0%A5%8D%E0%A4%B5+%E0%A4%95%E0%A5%80+%E0%A4%B9%E0%A5%88%E0%A4%9F%E0%A5%8D%E0%A4%B0%E0%A4%BF%E0%A4%95+Harsh+Kumar",
      },
      {
        language: "English",
        title: "Hattrick of Rising Hindutva",
        cover: "/books/hattrick-of-rising-hindutva-english.jpg",
        width: 250,
        height: 400,
        buyUrl: "https://www.amazon.in/s?k=Hattrick+of+Rising+Hindutva+Harsh+Kumar",
      },
    ],
  },
  {
    id: "performer-to-reformer",
    title: "Performer to Reformer",
    subtitle: "Amit Shah: Longest-Serving Home Minister",
    summary: "Harsh Kumar's latest book on Amit Shah, published in January 2025, with a foreword by Smriti Zubin Irani.",
    highlight: "Latest book · January 2025",
    accent: "navy",
    editions: [
      {
        language: "Hindi",
        title: "परफॉर्मर to रिफॉर्मर",
        cover: "/books/performer-to-reformer-hindi.jpg",
        width: 914,
        height: 1500,
        buyUrl: "https://www.amazon.in/s?k=%E0%A4%AA%E0%A4%B0%E0%A4%AB%E0%A5%89%E0%A4%B0%E0%A5%8D%E0%A4%AE%E0%A4%B0+to+%E0%A4%B0%E0%A4%BF%E0%A4%AB%E0%A5%89%E0%A4%B0%E0%A5%8D%E0%A4%AE%E0%A4%B0+Harsh+Kumar",
      },
      {
        language: "English",
        title: "Performer to Reformer",
        cover: "/books/performer-to-reformer-english.jpg",
        width: 964,
        height: 1500,
        buyUrl: "https://www.amazon.in/s?k=Performer+to+Reformer+Amit+Shah+Harsh+Kumar",
      },
    ],
  },
];
