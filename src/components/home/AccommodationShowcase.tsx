import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import PeekWindow from "./PeekWindow";

const fallbackStayImage =
  "https://nyotasprings.com/wp-content/uploads/2026/04/Home_game-drives-NY-916x1024.jpg";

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
  river: (
    <DetailIcon>
      <path d="M4 15c5-4 9-4 14 0s9 4 14 0" />
      <path d="M4 23c5-4 9-4 14 0s9 4 14 0" />
      <path d="M4 31c5-4 9-4 14 0s9 4 14 0" />
      <path d="M30 8c-4 1-7 3-9 7" />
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
  group: (
    <DetailIcon>
      <circle cx="13" cy="13" r="4" />
      <circle cx="27" cy="13" r="4" />
      <path d="M5 31c.5-7 3-11 8-11 3 0 5.2 1.4 6.8 4" />
      <path d="M35 31c-.5-7-3-11-8-11-3 0-5.2 1.4-6.8 4" />
    </DetailIcon>
  ),
  airstrip: (
    <DetailIcon>
      <path d="M5 23 35 12" />
      <path d="m19 18-5-9 3-1 8 8" />
      <path d="m25 16 8 5-3 1-10-3" />
      <path d="M7 31h26" />
    </DetailIcon>
  ),
  kitchen: (
    <DetailIcon>
      <path d="M7 8v10c0 3 2 5 5 5v10" />
      <path d="M12 8v10" />
      <path d="M17 8v10c0 3-2 5-5 5" />
      <path d="M28 8c4 5 5 10 2 15v10" />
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
  const familyImage =
    process.env.NEXT_PUBLIC_NYOTA_FAMILY_SUITE_IMAGE ||
    process.env.NEXT_PUBLIC_NYOTA_ABOUT_IMAGE ||
    fallbackStayImage;
  const standardImage =
    process.env.NEXT_PUBLIC_NYOTA_STANDARD_SUITE_IMAGE ||
    process.env.NEXT_PUBLIC_NYOTA_HERO_IMAGE ||
    fallbackStayImage;
  const privateCampImage =
    process.env.NEXT_PUBLIC_NYOTA_PRIVATE_CAMP_IMAGE ||
    process.env.NEXT_PUBLIC_NYOTA_ABOUT_IMAGE ||
    fallbackStayImage;

  const cards: StayCard[] = [
    {
      kicker: "Family stay",
      title: "Family Suite",
      summary:
        "A considered suite for families, with the Mara close enough to remain part of every quiet moment.",
      image: familyImage,
      href: "/accommodation",
      imagePosition: "center 54%",
      details: [
        { label: "Up to 4 Guests", icon: icons.guests },
        { label: "Private Deck", icon: icons.deck },
        { label: "River Outlook", icon: icons.river },
        { label: "Accessible", icon: icons.access },
      ],
    },
    {
      kicker: "Intimate stay",
      title: "Standard Suite",
      summary:
        "Canvas, calm and an open deck facing the landscape — designed to keep the outside world close.",
      image: standardImage,
      href: "/accommodation",
      imagePosition: "center 48%",
      details: [
        { label: "Private Suite", icon: icons.guests },
        { label: "Open Deck", icon: icons.deck },
        { label: "Mara Setting", icon: icons.river },
        { label: "Accessible", icon: icons.access },
      ],
    },
    {
      kicker: "Exclusive use",
      title: "Private Camp Stay",
      summary:
        "For groups and special stays, Nyota Springs can be experienced on a fully private basis by arrangement.",
      image: privateCampImage,
      href: "/plan-your-stay",
      imagePosition: "center 44%",
      details: [
        { label: "Full Camp Hire", icon: icons.group },
        { label: "Group Stays", icon: icons.guests },
        { label: "Siana Airstrip", icon: icons.airstrip },
        { label: "Accessible", icon: icons.access },
      ],
    },
  ];

  const peekCards = [
    {
      title: "Family Suite",
      meta: "Made for families",
      href: "/accommodation",
      image: familyImage,
      position: "center 55%",
    },
    {
      title: "Standard Suite",
      meta: "Quiet by design",
      href: "/accommodation",
      image: standardImage,
      position: "center 48%",
    },
    {
      title: "Private Camp",
      meta: "Exclusive use",
      href: "/plan-your-stay",
      image: privateCampImage,
      position: "center 44%",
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
            "--stay-image": `url("${card.image}")`,
            "--stay-image-position": card.imagePosition,
            "--stack-index": `${index}`,
          } as CSSProperties;

          return (
            <article className="stay-stack__card" key={card.title} style={style}>
              <div
                className="stay-stack__image"
                role="img"
                aria-label={`${card.title} at Nyota Springs`}
              >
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

      <div className="stay-peek-grid" aria-label="Explore Nyota Springs stays">
        {peekCards.map((card) => {
          const cardStyle = {
            position: "relative",
            overflow: "hidden",
          } as CSSProperties;

          return (
            <Link
              className="stay-peek"
              href={card.href}
              style={cardStyle}
              key={card.title}
            >
              <PeekWindow
                className="stay-peek__parallax"
                image={card.image}
                label={`${card.title} at Nyota Springs`}
                speed={0.5}
                overscan={1.65}
                position={card.position}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                }}
              />
              <span className="stay-peek__shade" aria-hidden="true" />
              <span className="stay-peek__copy">
                <strong>{card.title}</strong>
                <span>
                  {card.meta} <i aria-hidden="true">→</i>
                </span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
