import { books } from "@/lib/books";

export default function BooksSection() {
  return (
    <section className="books-section" aria-labelledby="books-heading">
      <div className="section-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span /> BOOKS BY HARSH KUMAR · पुस्तकें</p>
            <h2 id="books-heading">Read the <em>analysis.</em></h2>
          </div>
          <p className="channels-intro">Two books on India&apos;s politics, available on Amazon.</p>
        </div>
        <div className="book-list">
          {books.map((book) => (
            <article className={`book-card book-${book.accent}`} key={book.id}>
              {/* Typographic cover until the client supplies the real cover images. */}
              <div className="book-cover" aria-hidden="true">
                <span className="book-cover-author">Harsh Kumar</span>
                <span className="book-cover-title">{book.title}</span>
                <span className="book-cover-subtitle">{book.subtitle}</span>
              </div>
              <div className="book-body">
                <p className="book-highlight">{book.highlight}</p>
                <h3>{book.title}</h3>
                <p className="book-subtitle">{book.subtitle}</p>
                <p>{book.summary}</p>
                <a className="button button-dark" href={book.buyUrl} target="_blank" rel="noreferrer">
                  Buy on Amazon <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
