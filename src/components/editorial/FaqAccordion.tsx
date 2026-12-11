"use client";

import { useId, useState } from "react";
import styles from "./FaqAccordion.module.css";

type Question = { title: string; text: string };

export default function FaqAccordion({ items }: { items: readonly Question[] }) {
  const prefix = useId();
  const [open, setOpen] = useState<number | null>(null);
  return <div className={styles.accordion}>
    {items.map((item, index) => {
      const expanded = open === index;
      const id = `${prefix}-${index}`;
      return <article key={item.title} className={styles.item} data-expanded={expanded}>
        <h3 className={styles.heading}>
          <button type="button" id={`${id}-button`} className={styles.question}
            aria-expanded={expanded} aria-controls={`${id}-answer`}
            onClick={() => setOpen(previous => previous === index ? null : index)}>
            <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span className={styles.title}>{item.title}</span>
            <span className={styles.icon} aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14"/><path className={styles.vertical} d="M12 5v14"/></svg></span>
          </button>
        </h3>
        <div id={`${id}-answer`} role="region" aria-labelledby={`${id}-button`} aria-hidden={!expanded}
          inert={!expanded} className={styles.answer}>
          <div className={styles.clip}><p>{item.text}</p></div>
        </div>
      </article>;
    })}
  </div>;
}
