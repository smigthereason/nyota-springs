import HeroInsignia from "@/components/media/HeroInsignia";
import BookingPanel from "@/components/home/BookingPanel";
import styles from "./AccommodationPage.module.css";

import HeroVideo from "@/components/media/HeroVideo";
import heroFilms from "@/data/hero-films.json";



export default function AccommodationHero() {
  return (
    <section className={`${styles.hero} nyota-unified-hero`} aria-labelledby="accommodation-hero-title">
      <HeroVideo film={heroFilms.accommodation} className={styles.heroMedia} />
      <div className={styles.heroOverlay} aria-hidden="true" />

      <div className={`${styles.heroContent} nyota-unified-copy`}>
        <HeroInsignia />
        <p className={`${styles.eyebrow} nyota-hero-eyebrow`}>Stay at Nyota · Maasai Mara</p>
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
