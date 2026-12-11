import BookingPanel from "@/components/home/BookingPanel";
import styles from "./AccommodationPage.module.css";

import HeroVideo from "@/components/media/HeroVideo";
import heroFilms from "@/data/hero-films.json";

function StarOrnament() {
  return (
    <svg className={styles.heroOrnament} viewBox="0 0 250 58" aria-hidden="true">
      <path d="M16 38c24-21 44-19 66-6 18 11 34 10 43 2" />
      <path d="M234 38c-24-21-44-19-66-6-18 11-34 10-43 2" />
      <path d="M25 41c23-4 36 9 56 9 22 0 36-11 44-16" />
      <path d="M225 41c-23-4-36 9-56 9-22 0-36-11-44-16" />
      <path d="m125 3 4.2 8.5 9.4 1.4-6.8 6.6 1.6 9.3-8.4-4.4-8.4 4.4 1.6-9.3-6.8-6.6 9.4-1.4Z" className={styles.heroOrnamentFill} />
      <path d="m101 14 2.5 5.1 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8Z" className={styles.heroOrnamentFill} />
      <path d="m149 14 2.5 5.1 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8Z" className={styles.heroOrnamentFill} />
    </svg>
  );
}

export default function AccommodationHero() {
  return (
    <section className={styles.hero} aria-labelledby="accommodation-hero-title">
      <HeroVideo film={heroFilms.accommodation} className={styles.heroMedia} />
      <div className={styles.heroOverlay} aria-hidden="true" />

      <div className={styles.heroContent}>
        <StarOrnament />
        <p className={styles.eyebrow}>Stay at Nyota · Maasai Mara</p>
        <h1 id="accommodation-hero-title">Private suites, shaped by the landscape.</h1>
        <p className={styles.heroSummary}>
          Fully private suites across one hundred acres in Siana, with ensuite bathrooms,
          private decks and the Olmeirui River running through the property.
        </p>
      </div>

      <BookingPanel />
    </section>
  );
}
