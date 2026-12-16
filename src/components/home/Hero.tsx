import HeroInsignia from "@/components/media/HeroInsignia";
import BookingPanel from "./BookingPanel";

import HeroVideo from "@/components/media/HeroVideo";
import heroFilms from "@/data/hero-films.json";



export default function Hero() {
  return (
    <section className="hero nyota-unified-hero" id="top" aria-labelledby="hero-heading">
      <HeroVideo film={heroFilms.home} className="hero__media" />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="hero__center nyota-unified-copy">
        <HeroInsignia />
        <p className="nyota-hero-eyebrow" aria-hidden="true">&nbsp;</p>
        <h1 id="hero-heading" className="hero__title">
          A Quiet Safari Experience In<br />{" "}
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
