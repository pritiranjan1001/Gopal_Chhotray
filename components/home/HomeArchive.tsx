"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { homeContent } from "@/content/home";

function collectionName(href: string) {
  return href.includes("/letters") ? "Letters" : "Photographs";
}

function padIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

function slideBox(
  item: (typeof homeContent.archive)[number],
  distance: number,
  viewportWidth: number,
  viewportHeight: number,
) {
  const ratio = item.width / item.height;
  const compact = viewportWidth < 960;
  const driftRoom = compact ? 28 : 52;
  let maxWidth = compact ? viewportWidth * 0.42 : Math.min(viewportWidth * 0.24, 300);
  let maxHeight = Math.max(96, viewportHeight * 0.42);

  if (distance === 0) {
    maxWidth = compact ? viewportWidth * 0.86 : Math.min(viewportWidth * 0.7, 980);
    maxHeight = Math.max(140, viewportHeight - driftRoom * 2);
  } else if (distance === 1) {
    maxWidth = compact ? viewportWidth * 0.4 : Math.min(viewportWidth * 0.28, 360);
    maxHeight = Math.max(110, viewportHeight * 0.62);
  }

  let width = maxWidth;
  let height = width / ratio;
  if (height > maxHeight) {
    height = maxHeight;
    width = height * ratio;
  }

  return {
    width: Math.round(width),
    height: Math.round(height),
  };
}

export function HomeArchive() {
  const items = homeContent.archive;
  const [active, setActive] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [travel, setTravel] = useState({ start: 0, end: -1 });
  const reduceMotion = useReducedMotion();
  const headingId = useId();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetsRef = useRef<number[]>([]);
  const travelRef = useRef({ start: 0, end: -1 });
  const activeRef = useRef(0);
  const placedRef = useRef(false);
  const settleRef = useRef(0);
  const pillFrameRef = useRef(0);
  const pillTargetRef = useRef({ x: 0, y: 0, visible: false, ready: false });
  const pillCurrentRef = useRef({ x: 0, y: 0, opacity: 0 });
  const dragRef = useRef({
    active: false,
    pointerId: -1,
    startX: 0,
    originX: 0,
    moved: false,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
  });
  const x = useMotionValue(0);
  const pillX = useMotionValue(0);
  const pillY = useMotionValue(0);
  const pillOpacity = useMotionValue(0);
  const item = items[active];
  const maxIndex = items.length - 1;
  const progress = useTransform(x, (value) => {
    const span = travel.start - travel.end;
    if (span <= 0) return "0%";
    const ratio = Math.min(1, Math.max(0, (travel.start - value) / span));
    return `${ratio * 100}%`;
  });

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  const focusInset = useCallback(() => {
    const head = document.querySelector<HTMLElement>(".archive-stage-head");
    if (!head) return 28;
    const inset = Number.parseFloat(getComputedStyle(head).paddingLeft);
    return Number.isFinite(inset) ? inset : 28;
  }, []);

  const paintDrift = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const slides = track.querySelectorAll<HTMLElement>(".archive-drag-slide");
    const activeSlide = track.querySelector<HTMLElement>(".archive-drag-slide.is-active");
    const focusX = activeSlide
      ? focusInset() + activeSlide.offsetWidth / 2
      : viewport.clientWidth * 0.42;
    const trackX = x.get();
    const limit = Math.max(
      12,
      Math.min(viewport.clientWidth < 960 ? 28 : 48, viewport.clientHeight * 0.08),
    );
    slides.forEach((slide) => {
      const slideCenter = slide.offsetLeft + slide.offsetWidth / 2 + trackX;
      const drift = (slideCenter - focusX) * 0.1;
      const room = Math.max(0, (viewport.clientHeight - slide.offsetHeight) / 2 - 4);
      const y = Math.max(-Math.min(limit, room), Math.min(Math.min(limit, room), drift));
      slide.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
    });
  }, [focusInset, x]);

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;
    const slides = [
      ...track.querySelectorAll<HTMLElement>(".archive-drag-slide"),
    ];
    slides.forEach((slide, index) => {
      const box = slideBox(
        items[index],
        Math.abs(index - activeRef.current),
        viewport.clientWidth,
        viewport.clientHeight,
      );
      slide.style.width = `${box.width}px`;
      slide.style.height = `${box.height}px`;
    });
    offsetsRef.current = slides.map((slide) => slide.offsetLeft);
    paintDrift();
    const start = focusInset() - (offsetsRef.current[0] ?? 0);
    const end = focusInset() - (offsetsRef.current[maxIndex] ?? 0);
    travelRef.current = { start, end };
    setTravel((current) =>
      current.start === start && current.end === end ? current : { start, end },
    );
  }, [focusInset, items, maxIndex, paintDrift]);

  const targetFor = useCallback(
    (index: number) => focusInset() - (offsetsRef.current[index] ?? 0),
    [focusInset],
  );

  const nearestIndex = useCallback(
    (value: number) => {
      const focus = focusInset();
      let best = 0;
      let bestDistance = Number.POSITIVE_INFINITY;
      offsetsRef.current.forEach((offset, index) => {
        const distance = Math.abs(offset + value - focus);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = index;
        }
      });
      return best;
    },
    [focusInset],
  );

  const stopSettle = useCallback(() => {
    if (settleRef.current) {
      cancelAnimationFrame(settleRef.current);
      settleRef.current = 0;
    }
  }, []);

  const startSettle = useCallback(() => {
    stopSettle();
    const step = () => {
      if (dragRef.current.active) {
        settleRef.current = 0;
        return;
      }
      measure();
      const target = targetFor(activeRef.current);
      const current = x.get();
      if (reduceMotion || Math.abs(target - current) < 0.4) {
        x.set(target);
        settleRef.current = 0;
        return;
      }
      x.set(current + (target - current) * 0.14);
      settleRef.current = requestAnimationFrame(step);
    };
    settleRef.current = requestAnimationFrame(step);
  }, [measure, reduceMotion, stopSettle, targetFor, x]);

  const snapTo = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(maxIndex, index));
      if (next !== activeRef.current) {
        setActive(next);
        return;
      }
      startSettle();
    },
    [maxIndex, startSettle],
  );

  const placePill = useCallback(
    (clientX: number, clientY: number, visible: boolean) => {
      const stage = viewportRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const nextX = Math.min(rect.width - 18, Math.max(18, clientX - rect.left));
      const nextY = Math.min(rect.height - 18, Math.max(18, clientY - rect.top));
      pillTargetRef.current = {
        x: nextX,
        y: nextY,
        visible,
        ready: true,
      };
      pillCurrentRef.current.x = nextX;
      pillCurrentRef.current.y = nextY;
      pillCurrentRef.current.opacity = visible ? 1 : 0;
      pillX.set(nextX);
      pillY.set(nextY);
      pillOpacity.set(visible ? 1 : 0);
    },
    [pillOpacity, pillX, pillY],
  );

  useLayoutEffect(() => {
    activeRef.current = active;
    measure();
    if (dragRef.current.active) return;
    if (!placedRef.current || reduceMotion) {
      x.set(targetFor(active));
      placedRef.current = true;
      return;
    }
    startSettle();
  }, [active, measure, reduceMotion, startSettle, targetFor, x]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const observer = new ResizeObserver(() => {
      measure();
      if (!dragRef.current.active) startSettle();
    });
    observer.observe(viewport);
    observer.observe(track);
    const unsubscribe = x.on("change", paintDrift);
    return () => {
      observer.disconnect();
      unsubscribe();
    };
  }, [measure, paintDrift, startSettle, x]);

  useEffect(() => {
    const tick = () => {
      const target = pillTargetRef.current;
      const current = pillCurrentRef.current;
      current.opacity += ((target.visible ? 1 : 0) - current.opacity) * (reduceMotion ? 1 : 0.28);
      pillOpacity.set(current.opacity);
      pillFrameRef.current = requestAnimationFrame(tick);
    };
    pillFrameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(pillFrameRef.current);
  }, [pillOpacity, pillX, pillY, reduceMotion]);

  useEffect(() => {
    return () => {
      stopSettle();
      document.body.classList.remove("is-archive-dragging");
    };
  }, [stopSettle]);

  function clampTrack(value: number) {
    return Math.min(
      travelRef.current.start + 36,
      Math.max(travelRef.current.end - 36, value),
    );
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    stopSettle();
    const now = performance.now();
    dragRef.current = {
      active: true,
      pointerId: event.pointerId,
      startX: event.clientX,
      originX: x.get(),
      moved: false,
      lastX: event.clientX,
      lastTime: now,
      velocity: 0,
    };
    placePill(event.clientX, event.clientY, true);
    setDragging(true);
    document.body.classList.add("is-archive-dragging");
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture is unavailable for some synthetic events.
    }
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    placePill(event.clientX, event.clientY, true);
    if (!dragRef.current.active || event.pointerId !== dragRef.current.pointerId) {
      return;
    }
    const now = performance.now();
    const delta = event.clientX - dragRef.current.startX;
    const dt = Math.max(now - dragRef.current.lastTime, 8);
    const instant = (event.clientX - dragRef.current.lastX) / dt;
    dragRef.current.velocity = dragRef.current.velocity * 0.65 + instant * 0.35;
    dragRef.current.velocity = Math.max(-1.5, Math.min(1.5, dragRef.current.velocity));
    dragRef.current.lastX = event.clientX;
    dragRef.current.lastTime = now;
    if (Math.abs(delta) > 4) {
      dragRef.current.moved = true;
    }
    x.set(clampTrack(dragRef.current.originX + delta));
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current.active || event.pointerId !== dragRef.current.pointerId) {
      return;
    }
    const moved = dragRef.current.moved;
    const idle = performance.now() - dragRef.current.lastTime > 90;
    const velocity = idle ? 0 : dragRef.current.velocity;
    dragRef.current.active = false;
    dragRef.current.pointerId = -1;
    setDragging(false);
    document.body.classList.remove("is-archive-dragging");

    const stage = viewportRef.current?.getBoundingClientRect();
    const inside =
      !!stage &&
      event.clientX >= stage.left &&
      event.clientX <= stage.right &&
      event.clientY >= stage.top &&
      event.clientY <= stage.bottom;
    placePill(event.clientX, event.clientY, inside || event.pointerType !== "mouse");

    if (!moved) {
      const figure = (event.target as HTMLElement).closest<HTMLElement>(
        ".archive-drag-slide",
      );
      const index = Number(figure?.dataset.index);
      if (Number.isInteger(index)) {
        snapTo(index);
        return;
      }
    }

    const projected = x.get() + velocity * 110;
    snapTo(nearestIndex(projected));
  }

  return (
    <section
      className="home-archive"
      aria-labelledby={headingId}
      aria-roledescription="carousel"
      onKeyDown={(event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
          return;
        }

        event.preventDefault();
        snapTo(event.key === "ArrowRight" ? active + 1 : active - 1);
      }}
    >
      <div className="archive-stage-head">
        <div>
          <p className="home-archive-kicker">Photographs and letters</p>
          <h2 id={headingId}>From the archive</h2>
        </div>
        <Link href={item.href}>Open {collectionName(item.href).toLowerCase()}</Link>
      </div>

      <div className="archive-drag">
        <div
          ref={viewportRef}
          className={
            dragging
              ? "archive-drag-viewport is-dragging"
              : "archive-drag-viewport"
          }
          tabIndex={0}
          role="group"
          aria-label="Photograph gallery. Drag sideways or use the arrow keys."
          onPointerDown={(event) => {
            event.currentTarget.dataset.pointerFocus = "true";
            onPointerDown(event);
          }}
          onBlur={(event) => {
            delete event.currentTarget.dataset.pointerFocus;
          }}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerEnter={(event) => {
            placePill(event.clientX, event.clientY, true);
          }}
          onPointerLeave={(event) => {
            if (dragRef.current.active) return;
            if (event.pointerType === "mouse") {
              pillTargetRef.current.visible = false;
              pillCurrentRef.current.opacity = 0;
              pillOpacity.set(0);
            }
          }}
        >
          <motion.div ref={trackRef} className="archive-drag-track" style={{ x }}>
            {items.map((entry, index) => {
              const selected = index === active;
              const near = Math.abs(index - active) === 1;
              const className = [
                "archive-drag-slide",
                selected ? "is-active" : "",
                near ? "is-near" : "",
                entry.href.includes("/letters") ? "is-document" : "",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <figure
                  key={entry.src}
                  className={className}
                  data-index={index}
                  aria-hidden={!selected}
                >
                  <Image
                    src={entry.src}
                    alt={selected ? entry.alt : ""}
                    fill
                    sizes="(min-width: 960px) 78vw, 92vw"
                    draggable={false}
                    className="archive-drag-image"
                  />
                  <figcaption className="archive-drag-slide-meta">
                    {selected ? collectionName(entry.href) : padIndex(index)}
                  </figcaption>
                </figure>
              );
            })}
          </motion.div>

          <motion.span
            className="archive-drag-pill"
            aria-hidden="true"
            style={{ x: pillX, y: pillY, opacity: pillOpacity }}
          >
            Drag
            <span>↔</span>
          </motion.span>
        </div>
      </div>

      <div className="archive-stage-meta">
        <p aria-live="polite">
          <span>{collectionName(item.href)}</span>
          <span aria-hidden="true"> · </span>
          <span>{padIndex(active)}</span>
          <span aria-hidden="true"> / </span>
          <span>{padIndex(maxIndex)}</span>
        </p>
      </div>

      <div className="archive-stage-foot">
        <p className="archive-stage-brand" aria-hidden="true">
          Archive
        </p>
        <div className="archive-stage-rail" aria-hidden="true">
          <span className="archive-stage-line" />
          <motion.span className="archive-stage-mark" style={{ left: progress }} />
        </div>
      </div>

      <div className="sr-only" role="tablist" aria-label="Archive selection">
        {items.map((entry, index) => (
          <button
            key={entry.src}
            type="button"
            role="tab"
            aria-selected={index === active}
            onClick={() => snapTo(index)}
          >
            {padIndex(index)} {collectionName(entry.href)}
          </button>
        ))}
      </div>
    </section>
  );
}
