import HeroInsignia from "@/components/media/HeroInsignia";
import BookingPanel from "@/components/home/BookingPanel";
import styles from "./CampPage.module.css";

import HeroVideo from "@/components/media/HeroVideo";
import heroFilms from "@/data/hero-films.json";



export default function CampHero() {
  return (
    <section className={`${styles.hero} nyota-unified-hero`} aria-labelledby="camp-hero-title">
      <div className={styles.heroFilmFrame}>
        <HeroVideo film={heroFilms.camp} className={styles.heroMedia} />
      </div>
      <div className={styles.heroOverlay} aria-hidden="true" />

      <div className={`${styles.heroContent} nyota-unified-copy`}>
        <HeroInsignia />
        <p className={`${styles.eyebrow} nyota-hero-eyebrow`}>Siana · Maasai Mara</p>
        <h1 id="camp-hero-title">An oasis in the open savannah.</h1>
        <p className={styles.heroSummary}>
          One hundred private acres where river, woodland and open plains meet beneath the Mara sky.
        </p>
      </div>

      <BookingPanel />
    </section>
  );
}
