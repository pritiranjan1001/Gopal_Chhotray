"use client";

/*
 * Animation sequence adapted from the supplied Reading Room shelf
 * and the pull / turn / return idea in mawise/bookshelf (MIT).
 */

import Link from "next/link";
import { useReducedMotion } from "framer-motion";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ShelfBook } from "@/components/bookshelf/ShelfBook";
import {
  bookDims,
  poseTransform,
  pulledPose,
  restPose,
  shelfUnit,
  type ShelfBookRecord,
  type ShelfPose,
} from "@/lib/bookshelf";

type BookshelfProps = {
  books: readonly ShelfBookRecord[];
};

type ShelfView = {
  id: string | null;
  side: "front" | "back" | null;
};

const IDLE: ShelfView = { id: null, side: null };

export function Bookshelf({ books }: BookshelfProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const bookRefs = useRef<Record<string, HTMLElement | null>>({});
  const poses = useRef<Record<string, ShelfPose>>({});
  const viewRef = useRef<ShelfView>(IDLE);
  const lockRef = useRef(false);
  const [stageWidth, setStageWidth] = useState(960);
  const [view, setView] = useState<ShelfView>(IDLE);
  const [busy, setBusy] = useState(false);
  const [poseUnit, setPoseUnit] = useState(() => shelfUnit(960, books.length));

  const unit = shelfUnit(stageWidth, books.length);

  if (unit !== poseUnit) {
    setPoseUnit(unit);
    setView(IDLE);
  }
  const activeBook = books.find((book) => book.src === view.id) ?? null;

  const setShelfView = useCallback((next: ShelfView) => {
    viewRef.current = next;
    setView(next);
  }, []);

  const applyPose = useCallback((src: string, pose: ShelfPose) => {
    const node = bookRefs.current[src];
    if (!node) {
      return;
    }
    node.getAnimations().forEach((animation) => animation.cancel());
    node.style.transform = poseTransform(pose);
    poses.current[src] = pose;
  }, []);

  const move = useCallback(
    async (src: string, to: ShelfPose, duration: number) => {
      const node = bookRefs.current[src];
      const from = poses.current[src] ?? to;
      if (!node) {
        poses.current[src] = to;
        return;
      }

      const animation = node.animate(
        [{ transform: poseTransform(from) }, { transform: poseTransform(to) }],
        {
          duration: reduceMotion ? 1 : duration,
          easing: "cubic-bezier(.45,.05,.25,1)",
          fill: "forwards",
        },
      );

      try {
        await animation.finished;
      } catch {
        return;
      }

      node.style.transform = poseTransform(to);
      poses.current[src] = to;
      animation.cancel();
    },
    [reduceMotion],
  );

  const shownPose = useCallback(
    (book: ShelfBookRecord, rotateY: number): ShelfPose => {
      const stage = stageRef.current;
      const slot = slotRefs.current[book.src];
      const { width, height, thickness } = bookDims(book, unit);
      if (!stage || !slot) {
        return { x: 0, y: -12, z: 180, scale: 1.2, rotateY };
      }

      const stageBox = stage.getBoundingClientRect();
      const slotBox = slot.getBoundingClientRect();
      const lift = 140;
      const perspective = 1800 / (1800 - lift);
      const scale =
        Math.min((stageBox.height * 0.82) / height, (stageBox.width * 0.82) / width) /
        perspective;

      return {
        x: stageBox.left + stageBox.width / 2 - slotBox.left - slotBox.width / 2,
        y: stageBox.top + stageBox.height / 2 - slotBox.top - slotBox.height / 2,
        z: lift - (scale * thickness) / 2,
        scale,
        rotateY,
      };
    },
    [unit],
  );

  const putBack = useCallback(async () => {
    const current = viewRef.current;
    if (current.id === null) {
      return;
    }

    const book = books.find((item) => item.src === current.id);
    if (!book) {
      return;
    }

    if (current.side === "back") {
      setShelfView({ id: book.src, side: "front" });
      await move(book.src, shownPose(book, 0), 800);
    }

    await move(book.src, pulledPose(book, unit), 850);
    await move(book.src, restPose(book, unit), 550);
    setShelfView(IDLE);
  }, [books, move, setShelfView, shownPose, unit]);

  const takeOut = useCallback(
    async (book: ShelfBookRecord) => {
      setShelfView({ id: book.src, side: "front" });
      await move(book.src, pulledPose(book, unit), 550);
      await move(book.src, shownPose(book, 0), 900);
    },
    [move, setShelfView, shownPose, unit],
  );

  const turn = useCallback(async () => {
    const current = viewRef.current;
    if (current.id === null) {
      return;
    }

    const book = books.find((item) => item.src === current.id);
    if (!book) {
      return;
    }

    const nextSide = current.side === "front" ? "back" : "front";
    setShelfView({ id: book.src, side: nextSide });
    await move(book.src, shownPose(book, nextSide === "back" ? 180 : 0), 900);
  }, [books, move, setShelfView, shownPose]);

  const run = useCallback(async (job: () => Promise<void>) => {
    if (lockRef.current) {
      return;
    }
    lockRef.current = true;
    setBusy(true);
    try {
      await job();
    } finally {
      lockRef.current = false;
      setBusy(false);
    }
  }, []);

  const pick = useCallback(
    (book: ShelfBookRecord) => {
      void run(async () => {
        const current = viewRef.current;
        if (current.id === book.src) {
          if (current.side === "front") {
            await turn();
          } else {
            await putBack();
          }
          return;
        }

        await putBack();
        await takeOut(book);
      });
    },
    [putBack, run, takeOut, turn],
  );

  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) {
      return;
    }

    const update = () => setStageWidth(stage.clientWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    viewRef.current = IDLE;
    lockRef.current = false;
    for (const book of books) {
      applyPose(book.src, restPose(book, unit));
    }
  }, [applyPose, books, unit]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        void run(putBack);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [putBack, run]);

  return (
    <div className={`reading-shelf${activeBook ? " is-dim" : " is-idle"}`}>
      <div ref={stageRef} className="reading-shelf-stage">
        <div className="reading-shelf-row">
          {books.map((book) => (
            <ShelfBook
              key={book.src}
              book={book}
              unit={unit}
              selected={view.id === book.src}
              slotRef={(node) => {
                slotRefs.current[book.src] = node;
              }}
              bookRef={(node) => {
                bookRefs.current[book.src] = node;
              }}
              onPick={() => pick(book)}
            />
          ))}
        </div>
      </div>

      <div className="reading-shelf-bar" aria-live="polite">
        {activeBook ? (
          <>
            <p>
              {activeBook.title}
              {" · "}
              {activeBook.author}
            </p>
            <button
              type="button"
              disabled={busy}
              onClick={() => void run(turn)}
            >
              {view.side === "front" ? "Show back cover" : "Show front cover"}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void run(putBack)}
            >
              Return to shelf
            </button>
            <Link href={activeBook.href}>Open {activeBook.title}</Link>
          </>
        ) : (
          <p>Choose a book from the shelf.</p>
        )}
      </div>
    </div>
  );
}
