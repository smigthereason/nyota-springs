import Link from "next/link";
import type { CSSProperties } from "react";
import PeekWindow from "@/components/home/PeekWindow";
import styles from "./AccommodationPage.module.css";

import accommodationImages from "@/data/accommodation-gallery.json";
import { stayOptions } from "@/data/rates";

function Ornament() {
  return (
    <svg className={styles.ornament} viewBox="0 0 190 48" aria-hidden="true">
      <path d="M9 31c20-15 36-13 53-5 13 7 23 7 33 3" />
      <path d="M181 31c-20-15-36-13-53-5-13 7-23 7-33 3" />
      <path d="M18 35c18-2 28 7 43 7 16 0 27-8 34-13" />
      <path d="M172 35c-18-2-28 7-43 7-16 0-27-8-34-13" />
      <path d="m95 2 4 8 9 1-6.5 6.3 1.5 8.9-8-4.2-8 4.2 1.5-8.9L82 11l9-1Z" className={styles.ornamentFill} />
      <path d="m72 13 2.5 5 5.4.8-3.9 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-3.9-3.8 5.4-.8Z" className={styles.ornamentFill} />
      <path d="m118 13 2.5 5 5.4.8-3.9 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-3.9-3.8 5.4-.8Z" className={styles.ornamentFill} />
    </svg>
  );
}

function Arrow() {
  return <svg className={styles.arrow} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 19 19 5M9 5h10v10" /></svg>;
}

type Room = {
  id: string;
  number: string;
  title: string;
  intro: string;
  landscapeImage: string;
  portraitImage: string;
  primaryPosition: string;
  secondaryPosition: string;
  facts: Array<{ label: string; value: string }>;
};

export default function AccommodationStory() {
  const rooms: Room[] = [
    {
      id: "standard-safari-suite",
      number: "01",
      title: "Standard Safari Suite",
      intro:
        "A private ensuite suite centred on one Super King Bed, designed for single or double occupancy, with a private deck and select riverfront settings.",
      landscapeImage: accommodationImages.standard.path,
      portraitImage: accommodationImages.standardSecondary.path,
      primaryPosition: "center 48%",
      secondaryPosition: "center 52%",
      facts: [
        { label: "Bed", value: "1 Super King Bed" },
        { label: "Capacity", value: "Single or Double" },
        { label: "Bathroom", value: "Ensuite" },
        { label: "Outside", value: "Private deck · Select riverfront" },
      ],
    },
    {
      id: "superior-suite",
      number: "02",
      title: "Superior Suite",
      intro:
        "Extra flexibility for up to three guests, with one Super King Bed plus one Single Bed, an ensuite bathroom and a private deck.",
      landscapeImage: accommodationImages.superior.path,
      portraitImage: accommodationImages.superiorSecondary.path,
      primaryPosition: "center 46%",
      secondaryPosition: "center 50%",
      facts: [
        { label: "Beds", value: "1 Super King + 1 Single" },
        { label: "Capacity", value: "Up to 3" },
        { label: "Bathroom", value: "Ensuite" },
        { label: "Outside", value: "Private deck · Select riverfront deck" },
      ],
    },
    {
      id: "executive-suite",
      number: "03",
      title: "Executive Suite",
      intro:
        "Nyota's most spacious suite category, pairing a Super King and Single Bed with a private lounge, private deck and both indoor and outdoor showers.",
      landscapeImage: accommodationImages.executive.path,
      portraitImage: accommodationImages.executiveSecondary.path,
      primaryPosition: "center 48%",
      secondaryPosition: "center 44%",
      facts: [
        { label: "Beds", value: "1 Super King + 1 Single" },
        { label: "Capacity", value: "Up to 3" },
        { label: "Space", value: "XL suite · Private lounge" },
        { label: "Bathroom", value: "Indoor & outdoor shower" },
      ],
    },
    {
      id: "superior-family-suite",
      number: "04",
      title: "Superior Family Suite",
      intro:
        "Two separate bedrooms and a living room give families more space to settle in, with one Super King Bed, two Singles, an ensuite bathroom and a private deck.",
      landscapeImage: accommodationImages.family.path,
      portraitImage: accommodationImages.familySecondary.path,
      primaryPosition: "center 48%",
      secondaryPosition: "center 50%",
      facts: [
        { label: "Beds", value: "1 Super King + 2 Singles" },
        { label: "Capacity", value: "Up to 4" },
        { label: "Layout", value: "2 bedrooms · Living room" },
        { label: "Outside", value: "Ensuite · Private deck" },
      ],
    },
  ];

  const ambienceImage = accommodationImages.ambience.path;

  return (
    <>
      <section className={styles.intro} aria-labelledby="accommodation-intro-title">
        <div className={styles.wrap}>
          <div className={styles.introGrid}>
            <Ornament />
            <div className={styles.introCopy}>
              <p className={styles.kicker}>Accommodation</p>
              <h2 id="accommodation-intro-title">Room to arrive. Space to stay awhile.</h2>
              <p>
                Nyota Springs is set across 100 private acres in Siana, within the Greater Maasai
                Mara ecosystem. The property is fully wheelchair accessible, and every suite is
                designed as a private base for days spent in and around the Mara.
              </p>
              <p className={styles.suiteCount}><strong>4</strong> suite categories</p>
            </div>
          </div>

          <div className={styles.propertyFacts}>
            <div><span>01</span><strong>100 acres</strong><p>Private property</p></div>
            <div><span>02</span><strong>Olmeirui River</strong><p>Runs through the property</p></div>
            <div><span>03</span><strong>Siana Airstrip</strong><p>1 km · complimentary transfer</p></div>
            <div><span>04</span><strong>Accessible</strong><p>Wheelchair accessible throughout</p></div>
          </div>
        </div>
      </section>

      <section className={styles.rooms} aria-label="Nyota Springs suite categories">
        {rooms.map((room, index) => (
          <article
            className={`${styles.room} ${index % 2 === 1 ? styles.roomReverse : ""}`}
            id={room.id}
            key={room.id}
          >
            <div className={styles.wrap}>
              <div className={styles.roomGrid}>
                <div className={styles.roomCopy}>
                  <span className={styles.roomNumber}>{room.number}</span>
                  <p className={styles.kicker}>Suite category</p>
                  <h2>{room.title}</h2>
                  <p className={styles.roomIntro}>{room.intro}</p>

                  <dl className={styles.roomFacts}>
                    {room.facts.map((fact) => (
                      <div key={fact.label}>
                        <dt>{fact.label}</dt>
                        <dd>{fact.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <Link href={`/plan-your-stay?suite=${encodeURIComponent(room.title)}#enquiry`} className={styles.textLink}>
                    Enquire about this suite <Arrow />
                  </Link>
                </div>

                <div className={styles.roomVisuals}>
                  <PeekWindow
                    className={styles.roomMainWindow}
                    image={room.landscapeImage}
                    label={`${room.title} at Nyota Springs`}
                    speed={0.26}
                    overscan={1.16}
                    position={room.primaryPosition}
                  />
                  <PeekWindow
                    className={styles.roomDetailWindow}
                    image={room.portraitImage}
                    label={`${room.title} detail at Nyota Springs`}
                    speed={0.12}
                    overscan={1.12}
                    position={room.secondaryPosition}
                    style={{ "--peek-fit": "cover" } as CSSProperties}
                  />
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className={styles.stayModes} aria-labelledby="stay-modes-title">
        <div className={styles.wrap}>
          <div className={styles.stayModesHeading}>
            <p className={styles.kicker}>How you stay</p>
            <h2 id="stay-modes-title">Two ways to settle in.</h2>
          </div>

          <div className={styles.stayModesGrid}>
            <article>
              <PeekWindow className={styles.modePhoto} image={accommodationImages.fullExperience.path} label="Outdoor dining at Nyota Springs" speed={0.2} overscan={1.14} />
              <div className={styles.modeCopy}>
                <span>01 · Full board</span>
                <h3>The Full Experience</h3>
                <p>
                  Full-board accommodation with breakfast, lunch and dinner served through the
                  riverside restaurant, plus afternoon tea, campfire nibbles, filtered water and hot
                  beverages.
                </p>
                <Link className={styles.textLink} href={`/plan-your-stay?mode=${encodeURIComponent(stayOptions[0])}#enquiry`}>Enquire about full board <Arrow /></Link>
              </div>
            </article>
            <article>
              <PeekWindow className={styles.modePhoto} image={accommodationImages.privateRetreat.path} label="Private suite lounge at Nyota Springs" speed={0.2} overscan={1.14} />
              <div className={styles.modeCopy}>
                <span>02 · Private stay</span>
                <h3>The Private Retreat</h3>
                <p>
                  An in-suite kitchenette with a private chef available on request and an in-room bar
                  stocked on arrival. Bar drinks are charged separately.
                </p>
                <Link className={styles.textLink} href={`/plan-your-stay?mode=${encodeURIComponent(stayOptions[1])}#enquiry`}>Enquire about a private retreat <Arrow /></Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.ambience} aria-labelledby="accommodation-ambience-title">
        <PeekWindow
          className={styles.ambienceWindow}
          image={ambienceImage}
          label="A Nyota Springs suite in its natural woodland setting"
          speed={0.25}
          overscan={1.18}
          position="center 48%"
        />
        <div className={styles.ambienceShade} aria-hidden="true" />
        <div className={styles.ambienceCopy}>
          <p>Across the property</p>
          <h2 id="accommodation-ambience-title">Private by design. Connected by place.</h2>
          <span>Private suites · One hundred acres · Siana, Maasai Mara</span>
        </div>
      </section>

      <section className={styles.inclusions} aria-labelledby="stay-inclusions-title">
        <div className={styles.wrap}>
          <div className={styles.inclusionsHeading}>
            <p className={styles.kicker}>Full board</p>
            <h2 id="stay-inclusions-title">Know what is included.</h2>
            <p>
              Accommodation rates are full board. Park fees, game drives and additional activities
              are charged separately.
            </p>
          </div>

          <div className={styles.inclusionColumns}>
            <div className={styles.includedPanel}>
              <h3>Included</h3>
              <ul>
                <li>Breakfast, lunch &amp; dinner</li>
                <li>Afternoon tea &amp; campfire nibbles</li>
                <li>Filtered water &amp; hot beverages</li>
                <li>Wi-Fi</li>
                <li>Complimentary Siana Airstrip transfers</li>
                <li>Picnic meals on extended drives, per camp schedule</li>
                <li>Maasai dance</li>
              </ul>
            </div>
            <div className={styles.separatePanel}>
              <h3>Charged separately</h3>
              <ul>
                <li>Park fees &amp; community levy</li>
                <li>Game drives</li>
                <li>Additional activities</li>
                <li>Maasai Manyatta entry fee</li>
                <li>Laundry, extra meals, gratuities &amp; tips</li>
                <li>Items of a personal nature</li>
              </ul>
            </div>
          </div>

          <div className={styles.inclusionsActions}>
            <Link href="/rates-packages" className={styles.primaryCta}>View rates &amp; packages</Link>
            <Link href="/plan-your-stay" className={styles.secondaryCta}>Plan your stay</Link>
          </div>
        </div>
      </section>

      <section className={styles.accessibility} aria-labelledby="accommodation-accessibility-title">
        <div className={styles.wrap}>
          <p className={styles.kicker}>Accessibility</p>
          <h2 id="accommodation-accessibility-title">A stay with accessibility in mind.</h2>
          <p>
            The property is wheelchair accessible throughout, including the suites, restaurant, decks and grounds. If you have
            specific mobility requirements, share them with the reservations team before arrival so
            the stay can be planned appropriately.
          </p>
          <a href="mailto:reservations@nyotasprings.com" className={styles.textLink}>
            Talk to reservations <Arrow />
          </a>
        </div>
      </section>

      <section className={styles.finalCta} aria-labelledby="accommodation-final-title">
        <div className={styles.wrap}>
          <p>Siana · Greater Maasai Mara Ecosystem</p>
          <Ornament />
          <h2 id="accommodation-final-title">Choose your suite. Then let the Mara set the pace.</h2>
          <div className={styles.finalActions}>
            <Link href="/plan-your-stay" className={styles.primaryCta}>Reserve your stay</Link>
            <Link href="/rates-packages" className={styles.secondaryCta}>View 2026 / 2027 rates</Link>
          </div>
        </div>
      </section>
    </>
  );
}
