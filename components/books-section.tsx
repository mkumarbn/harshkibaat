import Image from "next/image";
import { books } from "@/lib/books";

const languageLabel = { Hindi: "हिंदी", English: "English" };

export default function BooksSection() {
  return (
    <section className="books-section" aria-labelledby="books-heading">
      <div className="section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> BOOKS BY HARSH KUMAR · पुस्तकें</p>
            <h2 id="books-heading">Read the <em>analysis.</em></h2>
          </div>
          <p className="channels-intro">Two books on India&apos;s politics, in Hindi and English, available on Amazon.</p>
        </div>
        <div className="book-list">
          {books.map((book) => (
            <article className={`book-card book-${book.accent}`} key={book.id}>
              <ul className="book-editions" aria-label={`${book.title} editions`}>
                {book.editions.map((edition) => (
                  <li key={edition.language}>
                    <a href={edition.buyUrl} target="_blank" rel="noreferrer" aria-label={`${edition.title} (${edition.language} edition) on Amazon`}>
                      <Image
                        src={edition.cover}
                        alt={`Cover of ${edition.title} by Harsh Kumar`}
                        width={edition.width}
                        height={edition.height}
                        className={edition.mockup ? "book-mockup" : undefined}
                        sizes="(max-width: 760px) 40vw, 180px"
                      />
                      <span className="book-edition-language">{languageLabel[edition.language]}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="book-body">
                <p className="book-highlight">{book.highlight}</p>
                <h3>{book.title}</h3>
                <p className="book-subtitle">{book.subtitle}</p>
                <p>{book.summary}</p>
                <div className="book-buy">
                  {book.editions.map((edition, index) => (
                    <a
                      key={edition.language}
                      className={`button ${index === 0 ? "button-dark" : "button-outline"}`}
                      href={edition.buyUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Buy {edition.language} edition <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
