import Link from "next/link";
import type { ReactNode } from "react";

const fallbackAboutImage =
  "https://nyotasprings.com/wp-content/uploads/2026/04/Home_game-drives-NY-916x1024.jpg";

type IconProps = { children: ReactNode };

function ServiceIcon({ children }: IconProps) {
  return (
    <svg className="about-metroluxe__service-icon" viewBox="0 0 48 48" aria-hidden="true">
      {children}
    </svg>
  );
}

const services = [
  {
    title: "Private Riverfront Camp",
    description:
      "One hundred private acres where riverine woodland, grassland and the Olmeirui River meet.",
    icon: (
      <ServiceIcon>
        <path d="M8 31c6-5 10-5 16 0s10 5 16 0" />
        <path d="M8 37c6-5 10-5 16 0s10 5 16 0" />
        <path d="M15 25V15h18v10" />
        <path d="m12 15 12-8 12 8" />
      </ServiceIcon>
    ),
  },
  {
    title: "Maasai Guided Safaris",
    description:
      "Game drives and guided walks led by people raised in and around this remarkable ecosystem.",
    icon: (
      <ServiceIcon>
        <circle cx="24" cy="13" r="5" />
        <path d="M16 38v-8c0-6 3-10 8-10s8 4 8 10v8" />
        <path d="M11 28h26" />
        <path d="M37 10v28" />
      </ServiceIcon>
    ),
  },
  {
    title: "Accessible Throughout",
    description:
      "Suites, restaurant, decks and grounds are designed to welcome guests with mobility requirements.",
    icon: (
      <ServiceIcon>
        <circle cx="21" cy="10" r="4" />
        <path d="M21 16v11h9l5 10" />
        <path d="M21 21h10" />
        <path d="M17 24a10 10 0 1 0 12 13" />
      </ServiceIcon>
    ),
  },
  {
    title: "Open-Air Dining",
    description:
      "Bush breakfasts, river-edge sundowners and private dinners remain connected to the landscape.",
    icon: (
      <ServiceIcon>
        <path d="M11 10v13c0 4 2 6 5 6v10" />
        <path d="M16 10v13" />
        <path d="M21 10v13c0 4-2 6-5 6" />
        <path d="M31 10c5 5 6 11 2 17v12" />
      </ServiceIcon>
    ),
  },
  {
    title: "Nature On Your Doorstep",
    description:
      "Eland, giraffe, waterbuck, birdlife and seasonal elephants move through the property itself.",
    icon: (
      <ServiceIcon>
        <path d="M10 35c5-11 10-17 20-23" />
        <path d="M20 28c-5-1-8-4-9-9 5 0 9 2 11 7" />
        <path d="M26 21c1-6 4-9 10-10 0 6-3 10-9 12" />
        <path d="M14 39h24" />
      </ServiceIcon>
    ),
  },
  {
    title: "Nyota Nights",
    description:
      "Dinner in the open air, a Maasai bonfire and an unobstructed Mara sky above the camp.",
    icon: (
      <ServiceIcon>
        <path d="M24 8c2 7-5 9-2 15 2 4 8 3 8-3 5 5 6 10 3 15-4 7-15 7-19 0-3-6 0-12 6-17-1 6 1 9 4 11" />
        <path d="m35 8 1.4 3 3.1.5-2.3 2.2.6 3.2-2.8-1.5-2.8 1.5.6-3.2-2.3-2.2 3.1-.5Z" />
      </ServiceIcon>
    ),
  },
];

function BrandOrnament() {
  return (
    <svg className="about-metroluxe__ornament" viewBox="0 0 190 48" aria-hidden="true">
      <path d="M9 31c20-15 36-13 53-5 13 7 23 7 33 3" />
      <path d="M181 31c-20-15-36-13-53-5-13 7-23 7-33 3" />
      <path d="M18 35c18-2 28 7 43 7 16 0 27-8 34-13" />
      <path d="M172 35c-18-2-28 7-43 7-16 0-27-8-34-13" />
      <path d="m95 2 4 8 9 1-6.5 6.3 1.5 8.9-8-4.2-8 4.2 1.5-8.9L82 11l9-1Z" className="about-metroluxe__ornament-fill" />
      <path d="m72 13 2.5 5 5.4.8-3.9 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-3.9-3.8 5.4-.8Z" className="about-metroluxe__ornament-fill" />
      <path d="m118 13 2.5 5 5.4.8-3.9 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-3.9-3.8 5.4-.8Z" className="about-metroluxe__ornament-fill" />
    </svg>
  );
}

export default function AboutSection() {
  const softWindowImage =
    process.env.NEXT_PUBLIC_NYOTA_ABOUT_IMAGE_SOFT;
  const archWindowImage =
    process.env.NEXT_PUBLIC_NYOTA_ABOUT_IMAGE_ARCH;

  return (
    <section className="about-metroluxe" id="about" aria-labelledby="about-heading">
      <div className="about-metroluxe__inner">
        <div className="about-metroluxe__intro">
          <div className="about-metroluxe__mark">
            <BrandOrnament />
          </div>

          <div className="about-metroluxe__copy">
            <h2 id="about-heading">Welcome to Nyota Springs<br />Maasai Mara</h2>
            <p>
              Set within the Siana area of the Maasai Mara, Nyota Springs sits on 100 acres of
              private land where grassland, woodland and the Olmeirui River come together beneath
              an expansive African sky. The camp is a quiet place to come back to.
            </p>
          </div>
        </div>

        <svg className="about-metroluxe__trail" viewBox="0 0 330 420" aria-hidden="true">
          <path d="M265 5c-59 12-35 83-38 132-3 50-27 63-57 45-36-22-63-18-84 15-29 45-28 107-20 167" />
          <path d="m57 350 10 15 10-15" />
        </svg>

        <div className="about-metroluxe__showcase">
          <div className="about-metroluxe__stats" aria-label="Nyota Springs at a glance">
            <div className="about-metroluxe__stat">
              <strong>100 <span>+</span></strong>
              <p>Private Acres</p>
            </div>
            <div className="about-metroluxe__stat">
              <strong>8</strong>
              <p>Intimate Tents</p>
            </div>
          </div>

          <div
            className="about-metroluxe__window about-metroluxe__window--soft"
            role="img"
            aria-label="A glimpse of Nyota Springs"
            style={{ backgroundImage: `url("${softWindowImage}")` }}
          />
          <div
            className="about-metroluxe__window about-metroluxe__window--arch"
            role="img"
            aria-label="A second glimpse of Nyota Springs"
            style={{ backgroundImage: `url("${archWindowImage}")` }}
          />

          <div className="about-metroluxe__more-wrap">
            <Link href="/the-camp" className="about-metroluxe__more">
              <span aria-hidden="true">↗</span>
              <strong>More About</strong>
            </Link>
          </div>
        </div>

        <div className="about-metroluxe__services">
          {services.map((service) => (
            <article key={service.title} className="about-metroluxe__service">
              {service.icon}
              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
