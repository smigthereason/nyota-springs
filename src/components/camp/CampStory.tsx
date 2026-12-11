import Link from "next/link";
import PeekWindow from "@/components/home/PeekWindow";
import styles from "./CampPage.module.css";

import { media } from "@/data/media";
import campIntroGallery from "@/data/camp-intro-gallery.json";
import wildlifeGallery from "@/data/camp-wildlife-gallery.json";
import campOriginalPhotos from "@/data/camp-original-photos.json";
import HeroVideo from "@/components/media/HeroVideo";
import heroFilms from "@/data/hero-films.json";

// Only use a verified original photograph here, never a deck or an unrelated bird.
const originals: Record<"river" | "eagle", string | null> = campOriginalPhotos;
const species = ["Eland", "Giraffe", "Waterbuck", "Bushbuck", "Elephant · seasonal", "Raptors & songbirds"];

function OriginalPhoto({ image, className, label }: { image: string | null; className: string; label: string }) {
  return image ? (
    <PeekWindow className={className} image={image} label={label} speed={0.18} overscan={1.12} />
  ) : (
    <div className={`${className} ${styles.photoPending}`}>
      <span>Nyota Springs · Field notes</span>
      <p>{label}</p>
      <small>Original photograph pending restoration</small>
    </div>
  );
}

const campImages = {
  river: originals.river,
  wildlife: wildlifeGallery.path,
  eagle: originals.eagle,
  dining: media.dining,
  people: media.people,
};

function SectionOrnament() {
  return (
    <svg className={styles.sectionOrnament} viewBox="0 0 190 48" aria-hidden="true">
      <path d="M9 31c20-15 36-13 53-5 13 7 23 7 33 3" />
      <path d="M181 31c-20-15-36-13-53-5-13 7-23 7-33 3" />
      <path d="m95 2 4 8 9 1-6.5 6.3 1.5 8.9-8-4.2-8 4.2 1.5-8.9L82 11l9-1Z" className={styles.sectionOrnamentFill} />
      <path d="m72 13 2.5 5 5.4.8-3.9 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-3.9-3.8 5.4-.8Z" className={styles.sectionOrnamentFill} />
      <path d="m118 13 2.5 5 5.4.8-3.9 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-3.9-3.8 5.4-.8Z" className={styles.sectionOrnamentFill} />
    </svg>
  );
}

export default function CampStory() {
  const {
    river: riverImage,
    wildlife: wildlifeImage,
    eagle: eagleImage,
    dining: diningImage,
    people: peopleImage,
  } = campImages;

  return (
    <>
      <section className={styles.introSection} aria-labelledby="camp-land-title">
        <div className={styles.wrap}>
          <div className={styles.landIntro}>
            <SectionOrnament />
            <p className={styles.kicker}>The land</p>
            <h2 id="camp-land-title">Open savannah. <span>Private land.</span></h2>
            <p className={styles.landLead}>
              Nyota Springs sits where grassland, riverine woodland and the Olmeirui River meet.
              The natural springs alongside the property supply clean water and are central to why
              this particular piece of the Mara became home to the camp.
            </p>
            <p className={styles.landClosing}>
              Beyond the camp, the horizon stays open. Within it, the pace is intentionally quiet —
              a place to return to after the day has unfolded outside.
            </p>
          </div>

          <dl className={styles.landFacts} aria-label="About the property">
            <div><dt>Private land</dt><dd><strong>100</strong> <span>acres</span></dd></div>
            <div><dt>Setting</dt><dd>Siana <span>· Maasai Mara</span></dd></div>
            <div><dt>Water</dt><dd>Olmeirui River</dd></div>
          </dl>

          <div className={styles.landPhotography}>
            <figure className={styles.landFeature}>
              <PeekWindow
                className={styles.landPhoto}
                image={campIntroGallery.landscape.path}
                label="People walking through open grassland and acacia trees"
                speed={0.18}
                overscan={1.12}
                position="center 62%"
              />
              <figcaption><span>01 / The landscape</span><span>On foot in the Mara</span></figcaption>
            </figure>
            <figure className={styles.landDetail}>
              <PeekWindow
                className={styles.woodlandPhoto}
                image={campIntroGallery.woodland.path}
                label="A zebra grazing beside the woodland at Nyota Springs"
                speed={0.18}
                overscan={1.12}
                position="center 58%"
              />
              <figcaption><span>02 / The woodland</span><span>Wildlife close to camp</span></figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className={styles.riverSection} aria-labelledby="camp-river-title">
        <div className={`${styles.wrap} ${styles.riverGrid}`}>
          <div className={styles.riverCopy}>
            <p className={styles.kicker}>The Olmeirui River</p>
            <h2 id="camp-river-title">You hear it before you see it.</h2>
            <p>
              The river winds around the property and stays close to the experience: audible from
              suites, visible from decks, beside the restaurant, and followed by wildlife moving
              through the grounds.
            </p>
            <p className={styles.pullQuote}>
              Water sets the rhythm here. Everything else seems to settle around it.
            </p>
          </div>

          <OriginalPhoto className={styles.riverWindow} image={riverImage} label="The Olmeirui River" />
        </div>
      </section>

      <section className={styles.wildlifeSection} aria-labelledby="camp-wildlife-title">
        <div className={styles.wrap}>
          <div className={styles.wildlifeHeading}>
            <div>
              <p className={styles.kicker}>Within the camp</p>
              <h2 id="camp-wildlife-title">The land is quietly alive.</h2>
            </div>
            <p>
              Wildlife moves through the 100-acre property rather than stopping at its edge.
              Eland, giraffe, waterbuck and bushbuck are regular visitors, with elephants passing
              seasonally along the nearby corridor and birdlife present throughout the day.
            </p>
          </div>

          <div className={styles.wildlifeVisuals}>
            <PeekWindow
              className={styles.wildlifeWide}
              image={wildlifeImage}
              label="Zebras grazing beside the suites at Nyota Springs"
              speed={0.12}
              overscan={1.08}
              position="center 55%"
            />
            <div className={styles.speciesPanel}>
              <p>Wildlife to look out for</p>
              <ul>{species.map(name => <li key={name}><span aria-hidden="true">✦</span>{name}</li>)}</ul>
            </div>
          </div>

          <article className={styles.residentFeature}>
            <OriginalPhoto className={styles.eagleWindow} image={eagleImage} label="The Martial Eagle" />
            <div className={styles.residentNote}>
              <p>Notable resident</p>
              <h3>The Martial Eagle</h3>
              <p>
                Africa&apos;s largest eagle nests and hunts within the property, often seen high in the
                acacias above camp — one of the quieter, more remarkable residents of Nyota Springs.
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className={styles.immersiveSection} aria-label="The character of Nyota Springs">
        <div className={styles.storyFilmFrame}>
          <HeroVideo film={heroFilms.home} className={styles.sectionVideo} />
          <div className={styles.immersiveShade} aria-hidden="true" />
        </div>
        <div className={styles.immersiveCopy}>
          <p>Private · Unhurried · Quietly alive</p>
          <h2>Luxury, without urgency.</h2>
          <span>Space to pause · Time to notice · Room to simply be</span>
        </div>
      </section>

      <section className={styles.diningSection} aria-labelledby="camp-dining-title">
        <div className={`${styles.wrap} ${styles.diningGrid}`}>
          <PeekWindow
            className={styles.diningWindow}
            image={diningImage}
            label="Outdoor dining at Nyota Springs"
            speed={0.5}
            overscan={1.56}
            position="center 50%"
          />

          <div className={styles.diningCopy}>
            <p className={styles.kicker}>Dining by the river</p>
            <h2 id="camp-dining-title">Always outdoors. Always connected to where you are.</h2>
            <p>
              The restaurant sits beside the Olmeirui River, seats up to 50 guests and opens to the landscape. Beyond the
              main dining area, meals move outside: bush breakfasts at first light, sundowners by the
              river, private dinners, and Nyota Nights beneath an unobstructed sky.
            </p>
            <p>
              Honey produced from bees among the camp&apos;s acacia and paperbark trees also finds its
              way into the kitchen.
            </p>
            <Link href="/experiences" className={styles.textLink}>Explore experiences <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className={styles.peopleSection} aria-labelledby="camp-people-title">
        <div className={`${styles.wrap} ${styles.peopleGrid}`}>
          <div className={styles.peopleCopy}>
            <p className={styles.kicker}>The people</p>
            <h2 id="camp-people-title">The people make the place.</h2>
            <p>
              Nyota&apos;s guides are Maasai, raised in and around this ecosystem. Their understanding of
              tracks, weather, wildlife and the rhythm of the land shapes how guests experience the Mara.
            </p>
            <p>
              The wider team is drawn from surrounding communities — neighbours and stakeholders in
              the place, not people brought in from somewhere else.
            </p>
            <Link href="/conservation" className={styles.textLink}>Our conservation story <span>↗</span></Link>
          </div>

          <PeekWindow
            className={styles.peopleWindow}
            image={peopleImage}
            label="The Nyota Springs team and surrounding community"
            speed={0.52}
            overscan={1.56}
            position="center 42%"
          />
        </div>
      </section>

      <section className={styles.gettingHere} id="getting-here" aria-labelledby="getting-here-title">
        <div className={styles.wrap}>
          <div className={styles.gettingHeading}>
            <p className={styles.kicker}>Find us</p>
            <h2 id="getting-here-title">Getting here.</h2>
            <p>Close enough for convenience. Far enough to remain undisturbed.</p>
          </div>

          <div className={styles.travelGrid}>
            <article>
              <span>01</span>
              <p>Nearest airstrip</p>
              <h3>Siana Airstrip · 1 km</h3>
              <p>Scheduled and charter flights connect from Nairobi Wilson Airport and Mombasa. Camp transfers are complimentary.</p>
            </article>
            <article>
              <span>02</span>
              <p>Maasai Mara Reserve</p>
              <h3>Sekenani Gate · 14 km</h3>
              <p>Approximately 20 minutes by road, keeping reserve access close while the camp itself remains away from the traffic.</p>
            </article>
            <article>
              <span>03</span>
              <p>By road from Nairobi</p>
              <h3>Approximately 5–6 hours</h3>
              <p>The drive runs via Narok and the Great Rift Valley. Transfers can be arranged directly with the Nyota team.</p>
            </article>
          </div>

          <div className={styles.accessibilityNote}>
            <span>Accessibility</span>
            <p>The suites, restaurant, decks and grounds are wheelchair accessible throughout.</p>
          </div>
        </div>
      </section>

      <section className={styles.journeyCta}>
        <div className={styles.storyFilmFrame}>
          <HeroVideo film={{ ...heroFilms.plan, poster: "/camp-gallery/bridge-poster.jpg" }} className={styles.sectionVideo} />
          <div className={styles.journeyShade} aria-hidden="true" />
        </div>
        <div className={`${styles.wrap} ${styles.journeyContent}`}>
          <p>Siana · Maasai Mara</p>
          <h2>Begin your journey.</h2>
          <div className={styles.ctaActions}>
            <Link href="/plan-your-stay" className={styles.primaryCta}>Plan your stay</Link>
            <Link href="/accommodation" className={styles.secondaryCta}>Explore accommodation</Link>
          </div>
        </div>
      </section>
    </>
  );
}
