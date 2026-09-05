import BookingPanel from "@/components/home/BookingPanel";
import styles from "./CampPage.module.css";

const fallbackCampImage =
  "https://nyotasprings.com/wp-content/uploads/2026/04/Home_game-drives-NY-916x1024.jpg";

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

export default function CampHero() {
  const image =
    process.env.NEXT_PUBLIC_NYOTA_CAMP_HERO_IMAGE ||
    process.env.NEXT_PUBLIC_NYOTA_HERO_IMAGE ||
    fallbackCampImage;

  return (
    <section className={styles.hero} aria-labelledby="camp-hero-title">
      <div
        className={styles.heroMedia}
        style={{ backgroundImage: `url("${image}")` }}
        aria-hidden="true"
      />
      <div className={styles.heroOverlay} aria-hidden="true" />

      <div className={styles.heroContent}>
        <StarOrnament />
        <p className={styles.eyebrow}>Siana · Maasai Mara</p>
        <h1 id="camp-hero-title">An oasis in the open savannah.</h1>
        <p className={styles.heroSummary}>
          One hundred private acres where river, woodland and open plains meet beneath the Mara sky.
        </p>
      </div>

      <BookingPanel />
    </section>
  );
}
