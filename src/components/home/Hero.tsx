import BookingPanel from "./BookingPanel";

const fallbackHeroImage =
  "https://nyotasprings.com/wp-content/uploads/2026/04/Home_game-drives-NY-916x1024.jpg";

function StarOrnament() {
  return (
    <svg className="hero__ornament" viewBox="0 0 250 58" aria-hidden="true">
      <path d="M16 38c24-21 44-19 66-6 18 11 34 10 43 2" />
      <path d="M234 38c-24-21-44-19-66-6-18 11-34 10-43 2" />
      <path d="M25 41c23-4 36 9 56 9 22 0 36-11 44-16" />
      <path d="M225 41c-23-4-36 9-56 9-22 0-36-11-44-16" />
      <path d="M125 24 132 35 125 46 118 35Z" className="hero__ornament-fill" />
      <path d="m125 3 4.2 8.5 9.4 1.4-6.8 6.6 1.6 9.3-8.4-4.4-8.4 4.4 1.6-9.3-6.8-6.6 9.4-1.4Z" className="hero__ornament-fill" />
      <path d="m101 14 2.5 5.1 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8Z" className="hero__ornament-fill" />
      <path d="m149 14 2.5 5.1 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8Z" className="hero__ornament-fill" />
      <path d="m53 26 2 4.1 4.6.7-3.3 3.2.8 4.6-4.1-2.2-4.1 2.2.8-4.6-3.3-3.2 4.6-.7Z" className="hero__ornament-fill" />
      <path d="m197 26 2 4.1 4.6.7-3.3 3.2.8 4.6-4.1-2.2-4.1 2.2.8-4.6-3.3-3.2 4.6-.7Z" className="hero__ornament-fill" />
    </svg>
  );
}

export default function Hero() {
  const heroImage = process.env.NEXT_PUBLIC_NYOTA_HERO_IMAGE;

  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div
        className="hero__media"
        style={{ backgroundImage: `url("${heroImage}")` }}
        aria-hidden="true"
      />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__center">
        <StarOrnament />
        <h1 id="hero-heading" className="hero__title">
          A Quiet Safari Experience In<br />
          The Maasai Mara.
        </h1>
        <p className="hero__summary">
          Discover a calm, intimate stay shaped by open savannah, warm hospitality,
          and the natural rhythm of the Mara.
        </p>
      </div>

      <BookingPanel />
    </section>
  );
}
