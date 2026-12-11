import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import PeekWindow from "./PeekWindow";
import { media } from "@/data/media";

type DetailIconProps = {
  children: ReactNode;
};

function DetailIcon({ children }: DetailIconProps) {
  return (
    <svg className="stay-stack__detail-icon" viewBox="0 0 40 40" aria-hidden="true">
      {children}
    </svg>
  );
}

const icons = {
  guests: (
    <DetailIcon>
      <circle cx="20" cy="12" r="5" />
      <circle cx="10.5" cy="16" r="3.5" />
      <circle cx="29.5" cy="16" r="3.5" />
      <path d="M11.5 31c.5-6.5 3.4-10 8.5-10s8 3.5 8.5 10" />
      <path d="M4.5 29c.3-4.7 2.4-7.2 6.1-7.2 1.5 0 2.8.4 3.8 1.2" />
      <path d="M35.5 29c-.3-4.7-2.4-7.2-6.1-7.2-1.5 0-2.8.4-3.8 1.2" />
    </DetailIcon>
  ),
  deck: (
    <DetailIcon>
      <path d="M5 28h30" />
      <path d="M8 28v6M32 28v6" />
      <path d="M9 22h22l-2-9H11l-2 9Z" />
      <path d="M15 13V8h10v5" />
    </DetailIcon>
  ),
  bed: (
    <DetailIcon>
      <path d="M5 27h30" />
      <path d="M7 27V14M33 27V18" />
      <path d="M7 18h26v9H7z" />
      <path d="M10 18v-5h9c3 0 5 2 5 5" />
      <path d="M8 27v6M32 27v6" />
    </DetailIcon>
  ),
  river: (
    <DetailIcon>
      <path d="M4 15c5-4 9-4 14 0s9 4 14 0" />
      <path d="M4 23c5-4 9-4 14 0s9 4 14 0" />
      <path d="M4 31c5-4 9-4 14 0s9 4 14 0" />
      <path d="M30 8c-4 1-7 3-9 7" />
    </DetailIcon>
  ),
  shower: (
    <DetailIcon>
      <path d="M10 14c0-5 3-8 8-8 4 0 7 2 8 6" />
      <path d="M24 12h7" />
      <path d="M27 17v2M22 17v2M32 17v2M24 23v2M29 23v2M19 23v2" />
      <path d="M8 34h24" />
    </DetailIcon>
  ),
  lounge: (
    <DetailIcon>
      <path d="M7 25v-6c0-3 2-5 5-5h16c3 0 5 2 5 5v6" />
      <path d="M5 25h30v8H5z" />
      <path d="M10 25v-4M30 25v-4" />
    </DetailIcon>
  ),
  access: (
    <DetailIcon>
      <circle cx="17" cy="8.5" r="3.5" />
      <path d="M17 14v9h8l4.5 9" />
      <path d="M17 18h9" />
      <path d="M13.5 21a8.5 8.5 0 1 0 10.5 11" />
    </DetailIcon>
  ),
};

type StayCard = {
  kicker: string;
  title: string;
  summary: string;
  image: string;
  href: string;
  imagePosition: string;
  details: Array<{ label: string; icon: ReactNode }>;
};

function BrandOrnament() {
  return (
    <svg className="stay-showcase__ornament" viewBox="0 0 190 48" aria-hidden="true">
      <path d="M9 31c20-15 36-13 53-5 13 7 23 7 33 3" />
      <path d="M181 31c-20-15-36-13-53-5-13 7-23 7-33 3" />
      <path d="M18 35c18-2 28 7 43 7 16 0 27-8 34-13" />
      <path d="M172 35c-18-2-28 7-43 7-16 0-27-8-34-13" />
      <path
        d="m95 2 4 8 9 1-6.5 6.3 1.5 8.9-8-4.2-8 4.2 1.5-8.9L82 11l9-1Z"
        className="stay-showcase__ornament-fill"
      />
      <path
        d="m72 13 2.5 5 5.4.8-3.9 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-3.9-3.8 5.4-.8Z"
        className="stay-showcase__ornament-fill"
      />
      <path
        d="m118 13 2.5 5 5.4.8-3.9 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-3.9-3.8 5.4-.8Z"
        className="stay-showcase__ornament-fill"
      />
    </svg>
  );
}

export default function AccommodationShowcase() {
  const standardImage =
    media.standard;
  const superiorImage =
    media.superior;
  const executiveImage =
    media.executive;
  const familyImage =
    media.family;

  const cards: StayCard[] = [
    {
      kicker: "Single or double",
      title: "Standard Safari Suite",
      summary:
        "One Super King Bed, an ensuite bathroom and a private deck, with select suites positioned riverfront.",
      image: standardImage,
      href: "/accommodation#standard-safari-suite",
      imagePosition: "center 48%",
      details: [
        { label: "1 Super King Bed", icon: icons.bed },
        { label: "Single or Double", icon: icons.guests },
        { label: "Private Deck", icon: icons.deck },
        { label: "Select Riverfront", icon: icons.river },
      ],
    },
    {
      kicker: "Up to three guests",
      title: "Superior Suite",
      summary:
        "One Super King Bed plus one Single Bed, with an ensuite bathroom, private deck and select riverfront deck settings.",
      image: superiorImage,
      href: "/accommodation#superior-suite",
      imagePosition: "center 48%",
      details: [
        { label: "King + Single", icon: icons.bed },
        { label: "Up to 3 Guests", icon: icons.guests },
        { label: "Private Deck", icon: icons.deck },
        { label: "Select Riverfront", icon: icons.river },
      ],
    },
    {
      kicker: "Extra space",
      title: "Executive Suite",
      summary:
        "An XL suite for up to three guests with a private lounge, private deck and both indoor and outdoor showers.",
      image: executiveImage,
      href: "/accommodation#executive-suite",
      imagePosition: "center 48%",
      details: [
        { label: "King + Single", icon: icons.bed },
        { label: "Private Lounge", icon: icons.lounge },
        { label: "Indoor + Outdoor Shower", icon: icons.shower },
        { label: "Up to 3 Guests", icon: icons.guests },
      ],
    },
    {
      kicker: "Made for families",
      title: "Superior Family Suite",
      summary:
        "Two separate bedrooms and a living room, with one Super King Bed, two Singles, an ensuite bathroom and private deck.",
      image: familyImage,
      href: "/accommodation#superior-family-suite",
      imagePosition: "center 50%",
      details: [
        { label: "Up to 4 Guests", icon: icons.guests },
        { label: "2 Bedrooms", icon: icons.bed },
        { label: "Living Room", icon: icons.lounge },
        { label: "Accessible Property", icon: icons.access },
      ],
    },
  ];


  return (
    <section className="stay-showcase" id="accommodation" aria-labelledby="stay-showcase-title">
      <div className="stay-showcase__heading">
        <BrandOrnament />
        <h2 id="stay-showcase-title">Designed for Stillness</h2>
      </div>

      <div className="stay-stack" aria-label="Nyota Springs accommodation options">
        {cards.map((card, index) => {
          const style = {
            "--stack-index": `${index}`,
          } as CSSProperties;

          return (
            <article className="stay-stack__card" key={card.title} style={style}>
              <div className="stay-stack__image">
                <PeekWindow className="stay-stack__window" image={card.image} label={`${card.title} at Nyota Springs`} position={card.imagePosition} overscan={1.18} speed={0.24} />
                <span className="stay-stack__kicker">{card.kicker}</span>
              </div>

              <div className="stay-stack__content">
                <h3>{card.title}</h3>
                <p className="stay-stack__summary">{card.summary}</p>

                <div className="stay-stack__details">
                  {card.details.map((detail) => (
                    <div className="stay-stack__detail" key={detail.label}>
                      {detail.icon}
                      <span>{detail.label}</span>
                    </div>
                  ))}
                </div>

                <Link className="stay-stack__cta" href={card.href}>
                  Discover More
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      <div className="stay-collection" aria-labelledby="stay-collection-title">
        <div className="stay-collection__heading">
          <p>Four ways to stay</p>
          <h2 id="stay-collection-title">Find your own corner of the Mara.</h2>
        </div>
        <div className="stay-collection__grid">
          {cards.map((card, index) => (
            <article className="stay-collection__card" key={card.title}>
              <Link href={card.href} className="stay-collection__photo" aria-label={`Explore ${card.title}`}>
                <PeekWindow className="stay-collection__window" image={card.image} label={`${card.title} at Nyota Springs`} position={card.imagePosition} overscan={1.18} speed={0.24} />
                <span className="stay-collection__number" aria-hidden="true">0{index + 1}</span>
              </Link>
              <div className="stay-collection__copy">
                <p className="stay-collection__kicker">{card.kicker}</p>
                <h3>{card.title}</h3>
                <p>{card.summary}</p>
                <div className="stay-collection__facts">{card.details.slice(0,2).map(detail => <span key={detail.label}>{detail.icon}{detail.label}</span>)}</div>
                <Link href={card.href} className="stay-collection__link">Explore suite <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
