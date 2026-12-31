"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { homeContent } from "@/content/home";

export function HomeHero() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const portraitY = useTransform(scrollY, [0, 720], [0, reduceMotion ? 0 : 26]);

  return (
    <section className="playbill-hero" aria-labelledby="hero-name">
      <div className="playbill-hero-grain" aria-hidden="true" />

      <div className="playbill-hero-inner">
        <aside className="playbill-rail" aria-label="Lifespan">
          <span>1916</span>
          <span className="playbill-rail-line" aria-hidden="true" />
          <span>2003</span>
        </aside>

        <div className="playbill-copy">
          <p className="playbill-role">{homeContent.hero.role}</p>

          <h1 id="hero-name">
            <span>Gopal</span>
            <span>
              <span className="playbill-surname">Chhotray</span>
            </span>
          </h1>

          <p className="playbill-statement">{homeContent.hero.statement}</p>

          <p className="playbill-link">
            <Link href="/life">Brief biography</Link>
          </p>
        </div>

        <motion.figure
          className="playbill-portrait"
          style={{ y: portraitY }}
        >
          <div className="playbill-portrait-frame">
            <Image
              src={homeContent.hero.image.src}
              alt={homeContent.hero.image.alt}
              fill
              sizes="(min-width: 1200px) 42vw, (min-width: 780px) 40vw, 92vw"
              preload
              fetchPriority="high"
              className="playbill-portrait-image"
            />
          </div>
          <figcaption>
            <span>{homeContent.biography.born.date}</span>
            <span>{homeContent.biography.died.date}</span>
          </figcaption>
        </motion.figure>
      </div>

      <a className="playbill-continue" href="#after-hero">
        Continue
      </a>
    </section>
  );
}
