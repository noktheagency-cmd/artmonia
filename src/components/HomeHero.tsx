"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useAnimationVisibility } from "./useAnimationVisibility";
import CinematicVideo from "@/components/CinematicVideo";
import { useSiteContentValue } from "@/components/SiteContentContext";
import { homePageCopy } from "@/data/site-copy";
import { videoExperience } from "@/data/videoExperience";
import styles from "./HomeHero.module.css";

function DownArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M6 14 14 6" />
      <path d="M7 6h7v7" />
    </svg>
  );
}

export default function HomeHero() {
  const [cardsOpen, setCardsOpen] = useState(false);
  const heroRef = useAnimationVisibility<HTMLElement>();
  const cardsRef = useRef<HTMLDivElement>(null);
  const heroAsset = videoExperience.hero;
  const copy = useSiteContentValue("home_page_copy", homePageCopy).hero;

  useEffect(() => {
    let frame = 0;
    let introFrame = 0;
    let introProgress = 0;
    let lastProgress = -1;
    let lastOpen = false;
    const introStart = performance.now() + 450;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function updateReveal() {
      frame = 0;
      const hero = heroRef.current;
      if (!hero) return;

      // Tie the reveal directly to distance: reversing scroll retraces the same frames.
      const distance = Math.max(0, -hero.getBoundingClientRect().top);
      const fadeDistance = Math.max(1, hero.clientHeight * 0.5);
      const progress = reducedMotion ? 1 : introProgress * Math.max(0, Math.min(1, 1 - distance / fadeDistance));
      // Transient animation values must not rerender the hero and video every frame.
      if (progress === lastProgress) return;
      lastProgress = progress;
      cardsRef.current?.style.setProperty("--reveal-progress", progress.toFixed(4));
      const open = progress > 0;
      if (open !== lastOpen) {
        lastOpen = open;
        setCardsOpen(open);
      }
    }

    function animateIntro(now: number) {
      const progress = Math.max(0, Math.min(1, (now - introStart) / 650));
      // Start with joined cards, then reveal with the former hover easing.
      introProgress = reducedMotion ? (now >= introStart ? 1 : 0) : 1 - Math.pow(1 - progress, 3);
      handleScroll();
      if (progress < 1) introFrame = window.requestAnimationFrame(animateIntro);
    }

    function handleScroll() {
      if (!frame) frame = window.requestAnimationFrame(updateReveal);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    window.addEventListener("pageshow", handleScroll);
    // Synchronize restored scroll positions as well as fresh page loads.
    updateReveal();
    introFrame = window.requestAnimationFrame(animateIntro);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("pageshow", handleScroll);
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(introFrame);
    };
  }, [heroRef]);

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty("--hero-pointer-x", `${x.toFixed(2)}%`);
    event.currentTarget.style.setProperty("--hero-pointer-y", `${y.toFixed(2)}%`);
    event.currentTarget.style.setProperty("--hero-shift-x", `${(((x - 50) / 50) * -7).toFixed(2)}px`);
    event.currentTarget.style.setProperty("--hero-shift-y", `${(((y - 50) / 50) * -5).toFixed(2)}px`);
  }

  return (
    <section
      ref={heroRef}
      className={cardsOpen ? `${styles.hero} ${styles.heroActive}` : styles.hero}
      aria-labelledby="home-hero-title"
      onPointerMove={handlePointerMove}
    >
      <div className={styles.background} aria-hidden="true">
        <CinematicVideo
          className={styles.heroFilm}
          eager
          playbackRate={cardsOpen ? 1.16 : 1}
          poster={heroAsset.poster}
          mobilePoster={heroAsset.mobilePoster}
          src={heroAsset.src}
        />
        <span className={styles.pointerAura} />
      </div>

      <div className={styles.heading}>
        <p className={styles.eyebrow}>
          <span className={styles.eyebrowSpark} aria-hidden="true">✦</span>
          <span className={styles.eyebrowWords}>
            {copy.eyebrow.split(/\s+/).map((word, index) => <span key={`${word}-${index}`}>{word}</span>)}
          </span>
        </p>
        <h1 id="home-hero-title">{copy.title}</h1>
      </div>

      <div ref={cardsRef} className={`${styles.cards} ${styles.scrollReveal}`}>
        <div className={styles.statueReveal}>
          <Image
            className={styles.statue}
            src="/assets/artmonia-statue-transparent.png"
            alt=""
            width={1000}
            height={755}
            sizes="(max-width: 760px) 260px, 540px"
            priority
          />
        </div>

        <article className={`${styles.card} ${styles.cardLeft}`}>
          <p className={styles.cardLabel}>{copy.leftLabel}</p>
          <h2>{copy.leftTitle.split("\n").map((line, index) => <span key={`${line}-${index}`}>{line}{index < copy.leftTitle.split("\n").length - 1 ? <br /> : null}</span>)}</h2>
          <span className={styles.cardRule} aria-hidden="true" />
          <p className={styles.cardText}>{copy.leftText}</p>
        </article>

        <Link
          className={styles.revealCta}
          href="/muraciet"
          tabIndex={cardsOpen ? 0 : -1}
          aria-hidden={!cardsOpen}
          style={{ pointerEvents: cardsOpen ? "auto" : "none", visibility: cardsOpen ? "visible" : "hidden" }}
        >
          <span>{copy.cta}</span>
          <ArrowUpRightIcon />
        </Link>

        <article className={`${styles.card} ${styles.cardRight}`}>
          <p className={styles.cardLabel}>{copy.rightLabel}</p>
          <h2>{copy.rightTitle.split("\n").map((line, index) => <span key={`${line}-${index}`}>{line}{index < copy.rightTitle.split("\n").length - 1 ? <br /> : null}</span>)}</h2>
          <span className={styles.cardRule} aria-hidden="true" />
          <p className={styles.cardText}>{copy.rightText}</p>
        </article>
      </div>

      <a className={styles.scrollCue} href="#academy" aria-label="Növbəti bölməyə keç">
        <DownArrowIcon />
      </a>
    </section>
  );
}
