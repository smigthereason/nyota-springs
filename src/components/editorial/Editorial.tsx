import HeroInsignia from "@/components/media/HeroInsignia";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Editorial.module.css";
import PeekWindow from "@/components/home/PeekWindow";
import HeroVideo, { type HeroFilm } from "@/components/media/HeroVideo";

export type Story = { title: string; text: string; image?: string; alt?: string; note?: string; night?: boolean; fullFrame?: boolean; film?: HeroFilm };
export function EditorialHero({ eyebrow, title, summary, film, children }: { eyebrow: string; title: string; summary: string; film: HeroFilm; children?: ReactNode }) {
  return <section className={`${styles.hero} nyota-unified-hero nyota-editorial-hero`} aria-labelledby="editorial-title">
    <HeroVideo className={styles.heroImage} film={film} />
    <div className={`${styles.heroContent} nyota-unified-copy`}><HeroInsignia /><p className={`${styles.kicker} nyota-hero-eyebrow`}>{eyebrow}</p><h1 id="editorial-title">{title}</h1><p>{summary}</p>{children}</div>
  </section>;
}
export function Section({ eyebrow, title, children, id }: { eyebrow?: string; title: string; children: ReactNode; id?: string }) {
  return <section className={styles.section} id={id}><div className={styles.wrap}>
    <div className={styles.sectionHeading}>{eyebrow && <p className={styles.kicker}>{eyebrow}</p>}<h2>{title}</h2></div>{children}</div></section>;
}
export function Stories({ items }: { items: Story[] }) {
  return <div className={styles.stories}>{items.map((item) => <article key={item.title} className={styles.story}>
    {item.film ? <div className={`${styles.storyPhoto} ${styles.storyFilm}`} role="img" aria-label={item.alt || item.title}><HeroVideo film={item.film} className={styles.storyFilmMedia} defer /></div> : item.image ? <PeekWindow className={item.fullFrame ? `${styles.storyPhoto} ${styles.fullFramePhoto}` : styles.storyPhoto} image={item.image} label={item.alt || item.title} /> : item.night ? <div className={styles.nightArt} aria-hidden="true"><svg viewBox="0 0 320 200" fill="none"><circle cx="220" cy="56" r="22" stroke="currentColor" strokeWidth="1"/><path d="M24 160 Q88 120 152 158 T296 146 M24 177 Q88 145 152 177 T296 165" stroke="currentColor" strokeWidth=".8"/><path d="M80 45v12m-6-6h12M142 82v8m-4-4h8M262 105v10m-5-5h10M172 27v8m-4-4h8M42 100v8m-4-4h8" stroke="currentColor" strokeLinecap="round"/></svg></div> : null}
    <div className={styles.storyCopy}><h3>{item.title}</h3><p>{item.text}</p>{item.note && <p className={styles.note}>{item.note}</p>}</div>
  </article>)}</div>;
}
export function Cards({ items }: { items: Story[] }) {
  return <div className={styles.cards}>{items.map((item) => <article key={item.title} className={styles.card}>{item.image && <PeekWindow className={styles.storyPhoto} image={item.image} label={item.alt || item.title} />}<div><h3>{item.title}</h3><p>{item.text}</p>{item.note && <p className={styles.note}>{item.note}</p>}</div></article>)}</div>;
}
export function Cta({ title = "Begin your journey.", text = "Tell us what you have in mind. We will help shape your stay in the Mara." }: { title?: string; text?: string }) {
  return <section className={styles.cta}><span className={styles.star} aria-hidden="true">✦</span><h2>{title}</h2><p>{text}</p><div className={styles.actions}><Link data-spring="" className={styles.button} href="/plan-your-stay">Plan your stay</Link><Link data-spring="" className={styles.outline} href="/rates-packages">Rates &amp; packages</Link></div></section>;
}
