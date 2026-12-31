"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { bookDims, type ShelfBookRecord } from "@/lib/bookshelf";

type ShelfBookProps = {
  book: ShelfBookRecord;
  unit: number;
  selected: boolean;
  slotRef: (node: HTMLButtonElement | null) => void;
  bookRef: (node: HTMLSpanElement | null) => void;
  onPick: () => void;
};

export function ShelfBook({
  book,
  unit,
  selected,
  slotRef,
  bookRef,
  onPick,
}: ShelfBookProps) {
  const { width, height, thickness } = bookDims(book, unit);
  const spineSize = Math.max(9, Math.min(18 * unit, thickness * 0.45));

  return (
    <button
      ref={slotRef}
      type="button"
      className={`reading-shelf-slot${selected ? " is-on" : ""}`}
      style={{ width: thickness, height }}
      aria-pressed={selected}
      aria-label={`${book.title} by ${book.author}`}
      onClick={onPick}
    >
      <span className="reading-shelf-nudge">
        <span
          ref={bookRef}
          className="reading-shelf-book"
          style={{ width, height, left: (thickness - width) / 2 }}
        >
          <span
            className="reading-shelf-face reading-shelf-front"
            style={{
              width,
              height,
              transform: `translateZ(${thickness / 2}px)`,
            }}
          >
            <Image
              src={book.src}
              alt=""
              fill
              sizes="(min-width: 860px) 280px, 70vw"
              className="reading-shelf-cover"
            />
          </span>
          <span
            className="reading-shelf-face reading-shelf-back"
            style={
              {
                width,
                height,
                transform: `rotateY(180deg) translateZ(${thickness / 2}px)`,
                background: book.spineColor,
                color: book.spineInk,
              } as CSSProperties
            }
          >
            <span className="reading-shelf-back-title">{book.title}</span>
            <span className="reading-shelf-back-author">{book.author}</span>
          </span>
          <span
            className="reading-shelf-face reading-shelf-spine"
            style={{
              width: thickness,
              height,
              left: (width - thickness) / 2,
              transform: `rotateY(-90deg) translateZ(${width / 2}px)`,
              background: book.spineColor,
              color: book.spineInk,
              fontSize: spineSize,
            }}
          >
            <span>{book.title}</span>
          </span>
          <span
            className="reading-shelf-face reading-shelf-paper"
            style={{
              width: Math.max(thickness - 4 * unit, 8),
              height: height - 8 * unit,
              left: (width - Math.max(thickness - 4 * unit, 8)) / 2,
              top: 4 * unit,
              transform: `rotateY(90deg) translateZ(${width / 2 - 4 * unit}px)`,
            }}
          />
          <span
            className="reading-shelf-face reading-shelf-top"
            style={{
              width: width - 6 * unit,
              height: Math.max(thickness - 4 * unit, 8),
              left: 3 * unit,
              top: (height - Math.max(thickness - 4 * unit, 8)) / 2,
              transform: `rotateX(90deg) translateZ(${height / 2 - 4 * unit}px)`,
            }}
          />
          <span
            className="reading-shelf-face reading-shelf-top"
            style={{
              width: width - 6 * unit,
              height: Math.max(thickness - 4 * unit, 8),
              left: 3 * unit,
              top: (height - Math.max(thickness - 4 * unit, 8)) / 2,
              transform: `rotateX(-90deg) translateZ(${height / 2 - 4 * unit}px)`,
            }}
          />
        </span>
      </span>
    </button>
  );
}
