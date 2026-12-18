"use client";

/* Static art assets need exact CSS-driven cropping and reveal effects. */
/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-unused-vars */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Brush, X } from "lucide-react";
import programStyles from "./Programs.module.css";
import Link from "next/link";
import {
  contact,
  courses,
  galleryImages,
  painPoints,
  testimonials,
  transformations
} from "@/data/site";
import SiteHeader from "@/components/SiteHeader";
import { transformationDefaults } from "@/lib/transformation-content";
import HomeNewsSection from "@/components/HomeNewsSection";
import HomeFaq from "@/components/HomeFaq";
import HomeTestimonials from "@/components/HomeTestimonials";
import HomeResultsSection from "@/components/HomeResultsSection";
import HomeStudentWorks from "@/components/HomeStudentWorks";
import { useAutoSlider } from "./useAutoSlider";
import { useAnimationVisibility } from "./useAnimationVisibility";
import HomeHero from "@/components/HomeHero";
// Moni is temporarily paused. Restore this import and the component below to resume.
// import MoniGuide from "@/components/moni/MoniGuide";
import CinematicVideo from "@/components/CinematicVideo";
import { SiteContentProvider, useSiteContentValue } from "@/components/SiteContentContext";
import { videoExperience } from "@/data/videoExperience";
import { globalCopy, homePageCopy } from "@/data/site-copy";
import type { SiteContentMap } from "@/lib/site-content";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="icon">
      <path d="M5 12h13" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function ContactIcon({ name }: { name: "clock" | "external" | "mail" | "pin" | "phone" }) {
  const paths = {
    clock: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3.2 2" />
      </>
    ),
    external: (
      <>
        <path d="M14 5h5v5" />
        <path d="M11 13 19 5" />
        <path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
      </>
    ),
    mail: (
      <>
        <rect x="4" y="6" width="16" height="12" rx="1.8" />
        <path d="m5 7 7 6 7-6" />
      </>
    ),
    pin: (
      <>
        <path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z" />
        <circle cx="12" cy="10" r="2.2" />
      </>
    ),
    phone: (
      <path d="M8.1 4.7 10 8.5 7.8 10a14.5 14.5 0 0 0 6.2 6.2l1.5-2.2 3.8 1.9-.5 3a2 2 0 0 1-2.2 1.6C9.7 19.4 4.6 14.3 3.5 7.4a2 2 0 0 1 1.6-2.2l3-.5Z" />
    )
  };

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="contact-icon-svg">
      {paths[name]}
    </svg>
  );
}

function Reveal({
  children,
  className = "",
  id,
  onPointerMove,
  style,
  variant = "from-bottom"
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  onPointerMove?: React.PointerEventHandler<HTMLDivElement>;
  style?: React.CSSProperties;
  variant?: "from-left" | "from-right" | "from-bottom" | "from-top" | "boom" | "flip" | "soft";
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      node.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -4% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} id={id} className={`reveal ${variant} ${className}`} style={style} onPointerMove={onPointerMove}>
      {children}
    </div>
  );
}

function BrushField() {

  return (
    <div
      className="brush-field"
      aria-hidden="true"
    >
      <div className="brush-orbit orbit-one" />
      <div className="brush-orbit orbit-two" />
      <div className="ink-line ink-a" />
      <div className="ink-line ink-b" />
    </div>
  );
}

function useTiltTargets() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
    const cleanups = targets.map((target) => {
      const onMove = (event: PointerEvent) => {
        const rect = target.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        target.style.setProperty("--tilt-x", `${x * 8}deg`);
        target.style.setProperty("--tilt-y", `${y * -8}deg`);
      };
      const onLeave = () => {
        target.style.setProperty("--tilt-x", "0deg");
        target.style.setProperty("--tilt-y", "0deg");
      };
      target.addEventListener("pointermove", onMove);
      target.addEventListener("pointerleave", onLeave);
      return () => {
        target.removeEventListener("pointermove", onMove);
        target.removeEventListener("pointerleave", onLeave);
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);
}

function ProblemTransformation() {
  const animationRef = useAnimationVisibility<HTMLElement>();
  const dynamicPainPoints = useSiteContentValue("pain_points", painPoints);
  const benefits = useSiteContentValue("transformations", transformationDefaults);
  const copy = useSiteContentValue("home_page_copy", homePageCopy).problem;
  return (
    <section ref={animationRef} className="split-band scroll-section" id="problem">
      <Reveal className="problem-showcase" variant="boom">
        <div className="problem-orbit" aria-label="Artmonia problemlər karuseli">
          <div className="orbit-aura" />
          <div className="thinking-figure" aria-hidden="true">
            <Image className="question-avatar real-girl-avatar" src="/assets/mona-lisa-thinking.png" alt="" width={1254} height={1254} sizes="(max-width: 640px) 60vw, 365px" loading="lazy" />
            <div className="problem-shadow" />
          </div>
          <div className="orbit-wheel">
            {dynamicPainPoints.map((point, index) => (
              <article key={point} className={`orbit-thought thought-${index + 1}`}>
                <div className="thought-bubble">
                  <p>{point}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="problem-question">
          <p className="small-label">{copy.label}</p>
          <h2>{copy.title}</h2>
          <p>{copy.text}</p>
        </div>
      </Reveal>
      <Reveal className="atelier-panel" variant="soft">
        <div className="sketch-result-board scroll-sketch" aria-label="Artmonia rəsm materialları">
          {benefits.image && <img src={benefits.image} alt={benefits.alt} loading="lazy" decoding="async" />}
          <div className="board-wash" />
          <div className="sketch-stage">
            <span className="sketch-label">{copy.sketchLabel}</span>
            <svg className="sketch-lines" viewBox="0 0 520 440" aria-hidden="true">
              <path className="ghost-sketch" d="M126 320 C150 220 190 146 260 126 C340 104 388 172 382 250 C374 344 284 382 204 344 C166 326 144 302 126 320Z" />
              <path className="ghost-sketch" d="M182 246 C234 214 298 214 348 246" />
              <path className="ghost-sketch" d="M210 174 C226 194 250 204 280 198 C310 192 326 174 342 154" />
              <path className="ghost-sketch" d="M176 336 C214 286 294 286 350 334" />
              <path className="sketch-path path-one" d="M126 320 C150 220 190 146 260 126 C340 104 388 172 382 250 C374 344 284 382 204 344 C166 326 144 302 126 320Z" />
              <path className="sketch-path path-two" d="M182 246 C234 214 298 214 348 246" />
              <path className="sketch-path path-three" d="M210 174 C226 194 250 204 280 198 C310 192 326 174 342 154" />
              <path className="sketch-path path-four" d="M176 336 C214 286 294 286 350 334" />
              <path className="sketch-path path-five" d="M96 374 C182 404 316 406 430 366" />
            </svg>
            <div className="stage-chip chip-system">{copy.systemChip}</div>
            <div className="stage-chip chip-feedback">{copy.feedbackChip}</div>
            <div className="stage-chip chip-mentor">{copy.mentorChip}</div>
            <div className="portfolio-stamp">{copy.portfolioStamp}</div>
          </div>
        </div>
        <div className="transformation-copy">
          <p className="small-label">{benefits.label}</p>
          <h2>{benefits.title}</h2>
          <div className="transformation-grid">
            {benefits.items.map((item, index) => (
              <article
                key={item.title}
                className={`stage-card stage-card-${index + 1} scroll-block`}
                data-scroll-order={index}
                style={{ "--step": index } as React.CSSProperties}
              >
                {item.image && <img src={item.image} alt={item.title} style={{ width: "100%", height: 140, objectFit: "cover", borderRadius: 16, marginBottom: 16 }} loading="lazy" />}
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Programs() {
  const dynamicCourses = useSiteContentValue<typeof courses>("courses", courses);
  const copy = useSiteContentValue("home_page_copy", homePageCopy).programs;
  const [selectedCourse, setSelectedCourse] = useState<(typeof courses)[number] | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const programDialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!selectedCourse) return;
    const previousOverflow = document.body.style.overflow;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedCourse(null);
      if (event.key === "Tab") {
        const controls = programDialogRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href], [tabindex="0"]');
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (!programDialogRef.current?.contains(document.activeElement)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", closeOnEscape);
    const focusFrame = requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", closeOnEscape);
      trigger?.focus({ preventScroll: true });
    };
  }, [selectedCourse]);

  return (
    <>
      <section className={`section-shell scroll-section ${programStyles.section}`} id="program">
        <Reveal className="section-heading wide" variant="from-bottom">
          <p>{copy.label}</p>
          <h2>{copy.title.split("\n").map((line, index) => <span key={`${line}-${index}`}>{line}{index < copy.title.split("\n").length - 1 ? <br /> : null}</span>)}</h2>
        </Reveal>
        <div className={programStyles.grid}>
          {dynamicCourses.map((course, index) => (
            <Reveal
              key={course.title}
              className={programStyles.card}
              variant="from-bottom"
              style={{ "--step": index, "--stagger": `${Math.min(index, 5) * 100}ms` } as React.CSSProperties}
            >
              <Link className={programStyles.select} href={`/programlar/${encodeURIComponent(course.title.toLowerCase().replace(/\s+/g, "-"))}`} aria-label={`${course.title} — ${copy.selectCta}`}>
                <span className={programStyles.top}>
                  <span className={programStyles.duration}>{course.duration}</span>
                  <span className={programStyles.arrow}><Brush aria-hidden="true" strokeWidth={1.8} /></span>
                </span>
                <span className={programStyles.media}>
                  <img src={course.image} alt="" loading="lazy" decoding="async" />
                </span>
                <span className={programStyles.name}>{course.title}</span>
                <span className={programStyles.description}>{course.text}</span>
                <span className={programStyles.cta}>{copy.selectCta}</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      {selectedCourse && typeof document !== "undefined" ? createPortal(
        <div className="program-modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedCourse(null);
        }}>
          <article ref={programDialogRef} className="program-modal" role="dialog" aria-modal="true" aria-labelledby="program-modal-title">
            <button ref={closeButtonRef} className="program-modal-close" type="button" onClick={() => setSelectedCourse(null)} aria-label="Pəncərəni bağla">
              <X aria-hidden="true" />
            </button>
            <div className="program-modal-media">
              <img src={selectedCourse.image} alt={`${selectedCourse.title} proqramı`} />
              <span>{selectedCourse.duration}</span>
            </div>
            <div className="program-modal-content">
              <span className="program-modal-label">{copy.cardLabel}</span>
              <h2 id="program-modal-title">{selectedCourse.title}</h2>
              <p className="program-modal-summary">{selectedCourse.text}</p>
              <p className="program-modal-details">{selectedCourse.details || selectedCourse.text}</p>
              <div className="program-modal-footer">
                <div className="program-modal-price">
                  <span>Proqramın qiyməti</span>
                  <strong>{selectedCourse.price?.trim() || "Qiymət üçün əlaqə saxlayın"}</strong>
                </div>
                <Link className="program-modal-cta" href="/muraciet">
                  Müraciət et <ArrowIcon />
                </Link>
              </div>
            </div>
          </article>
        </div>,
        document.body
      ) : null}
    </>
  );
}

function Results() {
  const dynamicTestimonials = useSiteContentValue("testimonials", testimonials);
  return (
    <section className="section-shell results scroll-section" id="results">
      <Reveal className="section-heading" variant="from-left">
        <p>Nəticələr</p>
        <h2>Tələbə nəticələri görünən inkişaf kimi təqdim olunur.</h2>
      </Reveal>
      <div className="result-board">
        <Reveal className="before-after" variant="boom">
          <div>
            <span>Əvvəl</span>
            <div className="sketch-card sketch-before" />
          </div>
          <div>
            <span>Sonra</span>
            <div className="sketch-card sketch-after" />
          </div>
        </Reveal>
        <Reveal className="result-copy" variant="from-right">
          <h3>Fatimə</h3>
          <p>
            Köhnə saytda &ldquo;təbriklər&rdquo; kimi qısa data vardı. Yeni təqdimatda bu hissə real əvvəl/sonra hekayəsi üçün
            genişləndirilib: səviyyə, müddət, mentor qeydi və portfolyo nəticəsi.
          </p>
          <a href="#lead" className="text-link">
            Nəticəni planla <ArrowIcon />
          </a>
        </Reveal>
      </div>
      <div className="testimonial-rail">
        {dynamicTestimonials.map((item) => (
          <blockquote key={item.name}>
            &ldquo;{item.quote}&rdquo;
            <cite>
              {item.name} <span>{item.role}</span>
            </cite>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

const quizProblems = [
  { id: "no-system", label: "Sistemsizəm" },
  { id: "no-colors", label: "Rəngləri bilmirəm" },
  { id: "no-goal", label: "Məqsədim yoxdur" },
  { id: "no-basics", label: "Əsasları bilmirəm" },
] as const;

const quizGenres = [
  { id: "portrait", label: "Portret" },
  { id: "landscape", label: "Mənzərə" },
  { id: "abstract", label: "Abstrakt" },
  { id: "still-life", label: "Natürmort" },
] as const;

const quizResults = {
  "no-system": {
    portrait: {
      module: "Modul 05: Portret & Fiqur",
      package: "Standart",
      reason: "Sistemli portret təlimi üçün tam proqram lazımdır.",
    },
    landscape: {
      module: "Modul 04: Kompozisiya",
      package: "Standart",
      reason: "Mənzərə üçün güclü kompozisiya əsası lazımdır.",
    },
    abstract: {
      module: "Modul 03: Rəng Nəzəriyyəsi",
      package: "Standart",
      reason: "Abstrakt sənət üçün rəng harmoniyası vacibdir.",
    },
    "still-life": {
      module: "Modul 01: Əsaslar & Proporsiya",
      package: "Standart",
      reason: "Natürmort üçün proporsiya əsasları mühümdür.",
    },
  },
  "no-colors": {
    portrait: {
      module: "Modul 03: Rəng Nəzəriyyəsi",
      package: "Standart",
      reason: "Portretdə canlı ton üçün rəng bilgisi şərtdir.",
    },
    landscape: {
      module: "Modul 03: Rəng Nəzəriyyəsi",
      package: "Standart",
      reason: "Mənzərədə atmosfer rənglərlə yaradılır.",
    },
    abstract: {
      module: "Modul 03: Rəng Nəzəriyyəsi",
      package: "Premium",
      reason: "Abstrakt rənglərdə dərinlik üçün fərdi mentorluq uyğundur.",
    },
    "still-life": {
      module: "Modul 03: Rəng Nəzəriyyəsi",
      package: "Standart",
      reason: "Natürmortda işıq-rəng əlaqəsi kritikdir.",
    },
  },
  "no-goal": {
    portrait: {
      module: "Modul 05: Portret & Fiqur",
      package: "Premium",
      reason: "Məqsəd qurmaq üçün fərdi mentorluq lazımdır.",
    },
    landscape: {
      module: "Modul 04: Kompozisiya",
      package: "Premium",
      reason: "Karyera məsləhəti ilə istiqamətini tapırsan.",
    },
    abstract: {
      module: "Modul 06: Final Layihə",
      package: "Premium",
      reason: "Final layihə ilə öz üslubunu kəşf edirsən.",
    },
    "still-life": {
      module: "Modul 01: Əsaslar & Proporsiya",
      package: "Standart",
      reason: "Əsaslardan başlayıb məqsədini formalaşdırırsan.",
    },
  },
  "no-basics": {
    portrait: {
      module: "Modul 01: Əsaslar & Proporsiya",
      package: "Standart",
      reason: "Portret çəkməzdən əvvəl əsaslar şərtdir.",
    },
    landscape: {
      module: "Modul 01: Əsaslar & Proporsiya",
      package: "Mini",
      reason: "Əsas formalar mənzərənin təməlidir.",
    },
    abstract: {
      module: "Modul 01: Əsaslar & Proporsiya",
      package: "Mini",
      reason: "Abstrakt işlər də əsas biliklər tələb edir.",
    },
    "still-life": {
      module: "Modul 02: İşıq və Kölgə",
      package: "Standart",
      reason: "Natürmort üçün işıq-kölgə əsasdır.",
    },
  },
} as const;

type QuizProblem = (typeof quizProblems)[number]["id"];
type QuizGenre = (typeof quizGenres)[number]["id"];

function QuizProblemArt({ problem }: { problem: QuizProblem }) {
  const icon = {
    "no-system": (
      <>
        <path d="M7 6.5h10M7 12h10M7 17.5h6" />
        <circle cx="4" cy="6.5" r="1" />
        <circle cx="4" cy="12" r="1" />
        <circle cx="4" cy="17.5" r="1" />
      </>
    ),
    "no-colors": (
      <>
        <path d="M12 3.5a8.5 8.5 0 1 0 0 17h1.15a1.85 1.85 0 0 0 1.85-1.85c0-.6-.28-1.16-.76-1.52a1.85 1.85 0 0 1 1.09-3.34H17a3.5 3.5 0 0 0 3.5-3.5A6.8 6.8 0 0 0 12 3.5Z" />
        <circle cx="7.9" cy="10" r=".8" />
        <circle cx="11.6" cy="7.7" r=".8" />
        <circle cx="16" cy="10.2" r=".8" />
      </>
    ),
    "no-goal": (
      <>
        <circle cx="12" cy="12" r="7.5" />
        <circle cx="12" cy="12" r="3.2" />
        <path d="m15.5 8.5 4-4M16.2 4.5h3.3v3.3" />
      </>
    ),
    "no-basics": (
      <>
        <path d="m6.2 17.8 1.1-4.1L16.9 4l3.1 3.1-9.7 9.6-4.1 1.1Z" />
        <path d="m14.8 6.1 3.1 3.1M5 20h14" />
      </>
    ),
  }[problem];

  return (
    <svg className={`quiz-problem-art ${problem}`} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {icon}
    </svg>
  );
}

function usePageScrollReveals() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(".scroll-section, .scroll-block"));
    if (!targets.length) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-scroll-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-scroll-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px -3% 0px" }
    );

    targets.forEach((target) => {
      const order = Number(target.dataset.scrollOrder ?? 0);
      const delay = Math.min(Math.max(order, 0), 5) * 85;
      target.style.setProperty("--scroll-delay", `${delay}ms`);
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);
}

function QuizGenreIcon({ genre }: { genre: QuizGenre }) {
  const icon = {
    portrait: (
      <>
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5.5 20c.8-3.7 3.1-5.5 6.5-5.5s5.7 1.8 6.5 5.5" />
      </>
    ),
    landscape: (
      <>
        <circle cx="17.2" cy="6.8" r="1.8" />
        <path d="m3.8 19 5.4-6 3.2 3.5 2.5-2.8L20.2 19H3.8Z" />
      </>
    ),
    abstract: (
      <>
        <path d="M5 8.4c1.3-3.3 5.7-4.8 8.6-2.6 2.1 1.5 5.4 1.2 5.4 4.2 0 2.8-3 3-4.4 4.8-1.6 2.1-.1 4.4-3 4.4-3.2 0-2.8-3.3-4.6-4.9C5.6 13 4 11.7 5 8.4Z" />
        <path d="m8 10 7.8 4" />
      </>
    ),
    "still-life": (
      <>
        <path d="M8.2 7.2h7.6M9.2 7.2l.8 3.1v5.5c0 1.3.9 2.2 2 2.2s2-.9 2-2.2v-5.5l.8-3.1" />
        <path d="M5 19h14" />
      </>
    ),
  }[genre];

  return (
    <svg className={`quiz-genre-icon ${genre}`} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {icon}
    </svg>
  );
}

const teacherPortraits = [
  { image: "/assets/teacher-vaqif.webp", tone: "ochre" },
  { image: "/assets/teacher-esmer.webp", tone: "ink" },
  { image: "/assets/teacher-emine.webp", tone: "meadow" }
];

function TeachersAtelier() {
  const copy = useSiteContentValue("home_page_copy", homePageCopy).teachers;
  const sliderRef = useAutoSlider<HTMLDivElement>(copy.people.map((person) => person.name).join("|"));
  return (
    <section className="teacher-atelier scroll-section" id="teachers">
      <Reveal className="teacher-atelier-heading" variant="from-left">
        <p className="small-label">{copy.label}</p>
        <h2>{copy.titleStart} <em>{copy.titleEmphasis}</em> {copy.titleEnd}</h2>
        <p>{copy.subtitle}</p>
      </Reveal>
      <div ref={sliderRef} className="teacher-poster-stage">
        {copy.people.map((teacher, index) => {
          const visual = teacherPortraits[index % teacherPortraits.length];
          const image = teacher.image ?? teacherPortraits[index]?.image;
          if (!image) return null;
          return (
          <Reveal key={`${teacher.name}-${index}`} className={`teacher-poster teacher-poster-${visual.tone}`} variant={index === 1 ? "boom" : index === 0 ? "from-left" : "from-right"}>
            <div className="teacher-poster-image"><img src={image} alt={teacher.name} loading="lazy" decoding="async" /></div>
            <div className="teacher-poster-caption">
              <span>{teacher.role || "Müəllim heyəti"}</span>
              {teacher.line ? <p>{teacher.line}</p> : null}
              <i aria-hidden="true" />
            </div>
          </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function AuditPrivacyFooter({ privacyPolicyPublished }: { privacyPolicyPublished: boolean }) {
  const dynamicContact = useSiteContentValue("contact", contact);
  const global = useSiteContentValue("global_copy", globalCopy);
  const copy = useSiteContentValue("home_page_copy", homePageCopy).footer;
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=Nizami+Cinema+Center%2C+Baku";
  const [ctaEngaged, setCtaEngaged] = useState(false);
  const footerCtaRef = useRef<HTMLDivElement | null>(null);
  const atelierAsset = videoExperience.atelier;

  useEffect(() => {
    const node = footerCtaRef.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        document.documentElement.classList.toggle(
          "cinematic-footer-active",
          entry.isIntersecting,
        );
      },
      { threshold: 0.35 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("cinematic-footer-active");
    };
  }, []);

  useEffect(() => {
    const panel = footerCtaRef.current;
    if (!panel) return;

    let cancelled = false;
    let revertAnimation = () => {};
    let contactScrollEnd: (() => number) | undefined;
    let animationFailed = false;
    let navigationFrame = 0;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-width: 761px)");

    const scrollToContact = () => {
      const contactPanel = document.getElementById("contact");
      const track = panel.parentElement?.parentElement;
      if (!contactPanel || !track) return;
      const headerBottom = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
      // The panel is transformed inside a sticky stage: its DOM position is not
      // the scroll position at which the map has finished entering the screen.
      const top = motion.matches && !animationFailed
        ? contactScrollEnd?.() ?? track.getBoundingClientRect().top + window.scrollY + Math.round(window.innerHeight * 1.25)
        : contactPanel.getBoundingClientRect().top + window.scrollY - headerBottom - 16;
      window.scrollTo({ top, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    };
    const scheduleContactScroll = () => {
      cancelAnimationFrame(navigationFrame);
      // Let the mobile drawer release its body scroll lock first.
      navigationFrame = requestAnimationFrame(scrollToContact);
    };
    const onContactClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.hash !== "#contact") return;
      event.preventDefault();
      if (window.location.hash !== "#contact") window.history.pushState(window.history.state, "", url.pathname + url.search + url.hash);
      scheduleContactScroll();
    };
    const onHashChange = () => {
      if (window.location.hash === "#contact") scheduleContactScroll();
    };
    document.addEventListener("click", onContactClick, true);
    window.addEventListener("hashchange", onHashChange);

    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, scrollTriggerModule]) => {
      if (cancelled) return;

      const gsap = gsapModule.gsap;
      gsap.registerPlugin(scrollTriggerModule.ScrollTrigger);
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference) and (min-width: 761px)", () => {
        const stage = panel.parentElement;
        const contactPanel = panel.nextElementSibling;
        const track = stage?.parentElement;

        if (!(stage instanceof HTMLElement) || !(contactPanel instanceof HTMLElement) || !(track instanceof HTMLElement)) return;

        const context = gsap.context(() => {
          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: track,
              start: "top top",
              end: () => `+=${Math.round(window.innerHeight * 1.25)}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          timeline
            .to(panel, {
              yPercent: -25,
              opacity: 0.36,
              scale: 0.985,
              transformOrigin: "50% 0%",
              force3D: true,
              ease: "none",
            }, 0)
            .fromTo(contactPanel, { yPercent: 100 }, {
              yPercent: 0,
              force3D: true,
              ease: "none",
            }, 0);

          contactScrollEnd = () => timeline.scrollTrigger!.end;
        }, panel);

        return () => {
          contactScrollEnd = undefined;
          context.revert();
        };
      });

      revertAnimation = () => media.revert();
      onHashChange();
    }).catch(() => {
      // Keep the contact area in normal document flow if GSAP cannot initialize.
      if (cancelled) return;
      animationFailed = true;
      onHashChange();
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(navigationFrame);
      document.removeEventListener("click", onContactClick, true);
      window.removeEventListener("hashchange", onHashChange);
      revertAnimation();
    };
  }, []);

  return (
    <>
    <section className="site-footer">
      <div className="footer-scroll-track">
      <div className="footer-scroll-stage">
      <div ref={footerCtaRef} className="footer-top cinematic-footer-top">
        <div className="footer-cinema-media">
          <CinematicVideo
            poster={copy.image || atelierAsset.poster}
            src={atelierAsset.src}
            playbackRate={ctaEngaged ? 0.72 : 1}
          />
        </div>
        <div className="footer-cinema-scrim" aria-hidden="true" />
        <div className="footer-top-content">
          <h2>{copy.title}</h2>
          <p>{copy.text}</p>
          <a
            href="/muraciet"
            className="button inverse"
            onPointerEnter={() => setCtaEngaged(true)}
            onPointerLeave={() => setCtaEngaged(false)}
            onFocus={() => setCtaEngaged(true)}
            onBlur={() => setCtaEngaged(false)}
          >
            {copy.cta} <ArrowIcon />
          </a>
        </div>
        <div className="footer-cinema-coordinate" aria-hidden="true">
          <span>{copy.latitude}</span>
          <i />
          <span>{copy.longitude}</span>
        </div>
      </div>
      <div className="footer-contact-layer" id="contact">
      <div className="footer-contact-map" data-scroll-order="1">
        <div className="footer-map-frame">
          <iframe
            title="Artmonia Academy xəritədə"
            src="https://www.google.com/maps?q=Nizami%20Cinema%20Center%2C%20Baku&z=16&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a className="footer-map-visit" href={mapUrl} target="_blank" rel="noreferrer">
            <span className="footer-map-visit-icon"><ContactIcon name="pin" /></span>
            <span>
              <strong>{copy.visitTitle}</strong>
              <small>{copy.visitSubtitle}</small>
            </span>
          </a>
          <a className="footer-map-open" href={mapUrl} target="_blank" rel="noreferrer">
            <span className="footer-map-open-icon"><ContactIcon name="external" /></span>
            {copy.openMap}
            <ArrowIcon />
          </a>
        </div>
        <address className="footer-contact">
          <div className="footer-contact-heading">
            <h2>{copy.contactTitle}</h2>
            <span aria-hidden="true" />
          </div>
          <div className="footer-contact-list">
            <div className="footer-contact-row">
              <span className="footer-contact-icon"><ContactIcon name="phone" /></span>
              <div>
                <span className="footer-contact-caption">{copy.phoneLabel}</span>
                <a href={`tel:${dynamicContact.phone.replace(/\s/g, "")}`}>{dynamicContact.phone}</a>
              </div>
            </div>
            <div className="footer-contact-row">
              <span className="footer-contact-icon"><ContactIcon name="mail" /></span>
              <div>
                <span className="footer-contact-caption">{copy.emailLabel}</span>
                <a href={`mailto:${dynamicContact.email}`}>{dynamicContact.email}</a>
              </div>
            </div>
            <div className="footer-contact-row">
              <span className="footer-contact-icon"><ContactIcon name="pin" /></span>
              <div>
                <span className="footer-contact-caption">{copy.addressLabel}</span>
                <p className="footer-location">{dynamicContact.address}</p>
              </div>
            </div>
          </div>
          <div className="footer-contact-note">
            <span className="footer-contact-icon"><ContactIcon name="clock" /></span>
            <p><strong>{copy.noteTitle}</strong>{copy.noteText}</p>
            <i aria-hidden="true" />
          </div>
        </address>
      </div>
      </div>
      </div>
      </div>
    </section>
    <footer className="site-legal-footer">
      <div className="footer-bottom scroll-block" data-scroll-order="2">
        <span>{global.copyright}</span>
        {privacyPolicyPublished ? <Link href="/mexfilik-siyaseti">Məxfilik siyasəti</Link> : null}
        <Link href="/istifade-sertleri">İstifadə şərtləri</Link>
        <Link href="/hesabi-sil">Hesabın silinməsi</Link>
        <span className="footer-quote">{copy.quote}</span>
      </div>
    </footer>
    </>
  );
}

function ArtmoniaSiteInner({ privacyPolicyPublished }: { privacyPolicyPublished: boolean }) {
  useTiltTargets();
  usePageScrollReveals();

  return (
    <>
      <BrushField />
      <SiteHeader />
      <HomeHero />
      {/* Moni is temporarily paused: <MoniGuide /> */}
      <main>
        <HomeNewsSection />
        <HomeResultsSection />
        <HomeStudentWorks />
        <ProblemTransformation />
        <Programs />
        <TeachersAtelier />
        <HomeFaq />
        <HomeTestimonials />
      </main>
      <AuditPrivacyFooter privacyPolicyPublished={privacyPolicyPublished} />
    </>
  );
}

export default function ArtmoniaSite({ content, privacyPolicyPublished = false }: { content: SiteContentMap; privacyPolicyPublished?: boolean }) {
  return (
    <SiteContentProvider content={content}>
      <ArtmoniaSiteInner privacyPolicyPublished={privacyPolicyPublished} />
    </SiteContentProvider>
  );
}
