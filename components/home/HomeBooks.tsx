"use client";

import Image from "next/image";
import Link from "next/link";
import { Bookshelf } from "@/components/bookshelf/Bookshelf";
import { homeContent } from "@/content/home";

export function HomeBooks() {
  return (
    <section className="home-section" aria-labelledby="published-books">
      <div className="site-wrap">
        <div className="home-section-head">
          <h2 id="published-books">Published books</h2>
          <Link href="/works/books">All published books</Link>
        </div>

        <Bookshelf books={homeContent.books} />

        <ul className="book-row">
          {homeContent.books.map((book) => (
            <li key={book.src}>
              <Link href={book.href} className="book-link">
                <figure>
                  <span className="media-frame">
                    <Image
                      src={book.src}
                      alt={book.alt}
                      width={book.width}
                      height={book.height}
                      sizes="(min-width: 900px) 22vw, 44vw"
                      className="h-auto w-full"
                    />
                  </span>
                  <figcaption>{book.title}</figcaption>
                </figure>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
