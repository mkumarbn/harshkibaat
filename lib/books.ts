export type Book = {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  highlight: string;
  buyUrl: string;
  accent: "saffron" | "navy";
};

// Facts come from the channel biography supplied by the client. Buy links search
// Amazon India until the client provides the exact product pages.
export const books: Book[] = [
  {
    id: "hindutva-ki-hattrick",
    title: "Hindutva Ki Hattrick",
    subtitle: "हिंदुत्व की हैट्रिक",
    summary: "Harsh Kumar's analysis of the 2024 Lok Sabha elections. It remained an Amazon bestseller for several months and is still among its top 20 books.",
    highlight: "Amazon bestseller for several months",
    buyUrl: "https://www.amazon.in/s?k=Hindutva+Ki+Hattrick+Harsh+Kumar",
    accent: "saffron",
  },
  {
    id: "amit-shah-performer-to-reformer",
    title: "Amit Shah",
    subtitle: "Performer to Reformer",
    summary: "Harsh Kumar's latest book on Amit Shah, published in January 2025 and enjoying tremendous success with readers.",
    highlight: "Latest book · January 2025",
    buyUrl: "https://www.amazon.in/s?k=Amit+Shah+Performer+to+Reformer+Harsh+Kumar",
    accent: "navy",
  },
];
