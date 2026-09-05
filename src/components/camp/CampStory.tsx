import Link from "next/link";
import PeekWindow from "@/components/home/PeekWindow";
import styles from "./CampPage.module.css";

const fallbackCampImage =
  "https://nyotasprings.com/wp-content/uploads/2026/04/Home_game-drives-NY-916x1024.jpg";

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
  const landImage =
    process.env.NEXT_PUBLIC_NYOTA_CAMP_LAND_IMAGE ||
    process.env.NEXT_PUBLIC_NYOTA_ABOUT_IMAGE_SOFT ||
    fallbackCampImage;
  const riverImage =
    process.env.NEXT_PUBLIC_NYOTA_CAMP_RIVER_IMAGE ||
    process.env.NEXT_PUBLIC_NYOTA_ABOUT_IMAGE_ARCH ||
    fallbackCampImage;
  const wildlifeImage =
    process.env.NEXT_PUBLIC_NYOTA_CAMP_WILDLIFE_IMAGE ||
    process.env.NEXT_PUBLIC_NYOTA_STANDARD_SUITE_IMAGE ||
    fallbackCampImage;
  const eagleImage =
    process.env.NEXT_PUBLIC_NYOTA_CAMP_EAGLE_IMAGE ||
    process.env.NEXT_PUBLIC_NYOTA_PRIVATE_CAMP_IMAGE ||
    fallbackCampImage;
  const diningImage =
    process.env.NEXT_PUBLIC_NYOTA_CAMP_DINING_IMAGE ||
    process.env.NEXT_PUBLIC_NYOTA_FAMILY_SUITE_IMAGE ||
    fallbackCampImage;
  const peopleImage =
    process.env.NEXT_PUBLIC_NYOTA_CAMP_PEOPLE_IMAGE ||
    process.env.NEXT_PUBLIC_NYOTA_ABOUT_IMAGE_SOFT ||
    fallbackCampImage;

  return (
    <>
      <section className={styles.introSection} aria-labelledby="camp-land-title">
        <div className={styles.wrap}>
          <div className={styles.introGrid}>
            <div className={styles.introAside}>
              <SectionOrnament />
              <span>100</span>
              <p>Private acres</p>
              <dl>
                <div><dt>Setting</dt><dd>Siana · Maasai Mara</dd></div>
                <div><dt>Water</dt><dd>Olmeirui River</dd></div>
              </dl>
            </div>

            <div className={styles.introCopy}>
              <p className={styles.kicker}>The land</p>
              <h2 id="camp-land-title">Open savannah. Private land.</h2>
              <p>
                Nyota Springs sits where grassland, riverine woodland and the Olmeirui River meet.
                The natural springs alongside the property supply clean water and are central to why
                this particular piece of the Mara became home to the camp.
              </p>
              <p>
                Beyond the camp, the horizon stays open. Within it, the pace is intentionally quiet —
                a place to return to after the day has unfolded outside.
              </p>
            </div>
          </div>

          <div className={styles.introWindows}>
            <PeekWindow
              className={styles.landWindow}
              image={landImage}
              label="Nyota Springs private land in the Maasai Mara"
              speed={0.5}
              overscan={1.65}
              position="center 48%"
            />
            <PeekWindow
              className={styles.landArch}
              image={riverImage}
              label="The landscape around Nyota Springs"
              speed={0.5}
              overscan={1.65}
              position="center 44%"
            />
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

          <PeekWindow
            className={styles.riverWindow}
            image={riverImage}
            label="Olmeirui River at Nyota Springs"
            speed={0.52}
            overscan={1.72}
            position="center 50%"
          />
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
              label="Wildlife around Nyota Springs"
              speed={0.48}
              overscan={1.65}
              position="center 45%"
            />
            <div className={styles.speciesPanel}>
              <span>Eland</span>
              <span>Giraffe</span>
              <span>Waterbuck</span>
              <span>Bushbuck</span>
              <span>Elephant · seasonal</span>
              <span>Raptors &amp; songbirds</span>
            </div>
            <PeekWindow
              className={styles.eagleWindow}
              image={eagleImage}
              label="Birdlife at Nyota Springs"
              speed={0.55}
              overscan={1.7}
              position="center 38%"
            />
          </div>

          <div className={styles.residentNote}>
            <p>Notable resident</p>
            <h3>The Martial Eagle</h3>
            <p>
              Africa&apos;s largest eagle nests and hunts within the property, often seen high in the
              acacias above camp — one of the quieter, more remarkable residents of Nyota Springs.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.immersiveSection} aria-label="The character of Nyota Springs">
        <PeekWindow
          className={styles.immersiveWindow}
          image={landImage}
          label="Open landscape at Nyota Springs"
          speed={0.42}
          overscan={1.55}
          position="center 46%"
        />
        <div className={styles.immersiveShade} aria-hidden="true" />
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
            overscan={1.68}
            position="center 50%"
          />

          <div className={styles.diningCopy}>
            <p className={styles.kicker}>Dining by the river</p>
            <h2 id="camp-dining-title">Always outdoors. Always connected to where you are.</h2>
            <p>
              The restaurant sits beside the Olmeirui River and opens to the landscape. Beyond the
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
            overscan={1.68}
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
        <div className={styles.wrap}>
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
