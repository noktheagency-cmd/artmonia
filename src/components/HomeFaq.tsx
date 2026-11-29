"use client";

import { useId, useState } from "react";
import { useSiteContentValue } from "./SiteContentContext";
import styles from "./HomeFaq.module.css";

export default function HomeFaq() {
  const id = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const content = useSiteContentValue("home_faq", { title: "", questions: [] as { q: string; a: string }[] });
  const questions = content.questions.filter((item) => item.q.trim() && item.a.trim());
  if (!questions.length) return null;

  return (
    <section id="faq" className={styles.section} aria-labelledby="home-faq-title">
      <h2 id="home-faq-title" className={styles.title}>{!content.title || ["Ən çox verilən suallar", "Tez-tez verilən suallar"].includes(content.title.trim()) ? "FAQ" : content.title}</h2>
      <div className={styles.list}>
        {questions.map((item, index) => (
          <article className={`${styles.item} ${openIndex === index ? styles.open : ""}`} key={`${index}-${item.q}`}>
            <button
              className={styles.question}
              type="button"
              aria-expanded={openIndex === index}
              aria-controls={`${id}-answer-${index}`}
              onClick={() => setOpenIndex((current) => current === index ? null : index)}
            >
              <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <span>{item.q}</span>
              <span className={styles.toggle} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14" />
                  {openIndex !== index && <path d="M12 5v14" />}
                </svg>
              </span>
            </button>
            <div id={`${id}-answer-${index}`} className={styles.answerPanel} aria-hidden={openIndex !== index}>
              <div className={styles.answerInner}><p className={styles.answer}>{item.a}</p></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
