import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

const INSTAGRAM_URL =
  "https://www.instagram.com/nyotasprings?igsi=MXIwMXEzamxkOGZyMw%3D%3D";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61590091120423";
const TIKTOK_URL =
  "https://www.tiktok.com/@nyotaspringscampmara?_r=1&_t=ZS-99RfZPffxFR";

const fallbackSocialImage =
  "https://nyotasprings.com/wp-content/uploads/2026/04/Home_game-drives-NY-916x1024.jpg";

type IconProps = {
  children: ReactNode;
  className?: string;
};

function Icon({ children, className }: IconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5" />
      <circle cx="12" cy="12" r="4.1" />
      <circle cx="17.4" cy="6.8" r="1" className={styles.iconFill} />
    </Icon>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M13.5 21v-8h2.8l.5-3.2h-3.3V7.7c0-.9.3-1.6 1.7-1.6H17V3.2c-.8-.1-1.7-.2-2.5-.2-2.5 0-4.2 1.5-4.2 4.4v2.4H7.5V13h2.8v8h3.2Z" />
    </Icon>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M14.2 3c.5 2.6 2 4.1 4.8 4.3v3.1c-1.8.1-3.4-.5-4.8-1.5v6.2a5.9 5.9 0 1 1-5.1-5.8v3.2a2.8 2.8 0 1 0 2 2.7V3h3.1Z" />
    </Icon>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M7.4 3.8 4.5 6.1c-.7.6-.9 1.6-.5 2.5 2.4 5.6 5.8 9 11.4 11.4.9.4 1.9.2 2.5-.5l2.3-2.9-4.4-3-2 2c-2.5-1.2-4.2-2.9-5.4-5.4l2-2-3-4.4Z" />
    </Icon>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </Icon>
  );
}

function PinIcon({ className }: { className?: string }) {
  return (
    <Icon className={className}>
      <path d="M12 21s6-5.5 6-11a6 6 0 1 0-12 0c0 5.5 6 11 6 11Z" />
      <circle cx="12" cy="10" r="2" />
    </Icon>
  );
}

function BrandOrnament() {
  return (
    <svg className={styles.ornament} viewBox="0 0 190 48" aria-hidden="true">
      <path d="M9 31c20-15 36-13 53-5 13 7 23 7 33 3" />
      <path d="M181 31c-20-15-36-13-53-5-13 7-23 7-33 3" />
      <path d="M18 35c18-2 28 7 43 7 16 0 27-8 34-13" />
      <path d="M172 35c-18-2-28 7-43 7-16 0-27-8-34-13" />
      <path
        d="m95 2 4 8 9 1-6.5 6.3 1.5 8.9-8-4.2-8 4.2 1.5-8.9L82 11l9-1Z"
        className={styles.ornamentFill}
      />
      <path
        d="m72 13 2.5 5 5.4.8-3.9 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-3.9-3.8 5.4-.8Z"
        className={styles.ornamentFill}
      />
      <path
        d="m118 13 2.5 5 5.4.8-3.9 3.8.9 5.4-4.9-2.6-4.9 2.6.9-5.4-3.9-3.8 5.4-.8Z"
        className={styles.ornamentFill}
      />
    </svg>
  );
}

import styles from "./SocialFooter.module.css";

export default function SocialFooter() {
  const instagramPosts = [
    {
      image:
        process.env.NEXT_PUBLIC_NYOTA_INSTAGRAM_IMAGE_1 ||
        process.env.NEXT_PUBLIC_NYOTA_FAMILY_SUITE_IMAGE ||
        fallbackSocialImage,
      url: process.env.NEXT_PUBLIC_NYOTA_INSTAGRAM_POST_1 || INSTAGRAM_URL,
    },
    {
      image:
        process.env.NEXT_PUBLIC_NYOTA_INSTAGRAM_IMAGE_2 ||
        process.env.NEXT_PUBLIC_NYOTA_STANDARD_SUITE_IMAGE ||
        fallbackSocialImage,
      url: process.env.NEXT_PUBLIC_NYOTA_INSTAGRAM_POST_2 || INSTAGRAM_URL,
    },
    {
      image:
        process.env.NEXT_PUBLIC_NYOTA_INSTAGRAM_IMAGE_3 ||
        process.env.NEXT_PUBLIC_NYOTA_ABOUT_IMAGE_SOFT ||
        fallbackSocialImage,
      url: process.env.NEXT_PUBLIC_NYOTA_INSTAGRAM_POST_3 || INSTAGRAM_URL,
    },
    {
      image:
        process.env.NEXT_PUBLIC_NYOTA_INSTAGRAM_IMAGE_4 ||
        process.env.NEXT_PUBLIC_NYOTA_ABOUT_IMAGE_ARCH ||
        fallbackSocialImage,
      url: process.env.NEXT_PUBLIC_NYOTA_INSTAGRAM_POST_4 || INSTAGRAM_URL,
    },
    {
      image:
        process.env.NEXT_PUBLIC_NYOTA_INSTAGRAM_IMAGE_5 ||
        process.env.NEXT_PUBLIC_NYOTA_PRIVATE_CAMP_IMAGE ||
        fallbackSocialImage,
      url: process.env.NEXT_PUBLIC_NYOTA_INSTAGRAM_POST_5 || INSTAGRAM_URL,
    },
  ];

  const rotations = ["-11deg", "-4deg", "8deg", "-6deg", "12deg"];

  return (
    <section className={styles.shell} aria-label="Nyota Springs social media and footer">
      <div className={styles.instagram}>
        <div className={styles.instagramHeading}>
          <BrandOrnament />
          <p>Follow the Mara</p>
          <h2>From Instagram</h2>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            @nyotasprings
          </a>
        </div>

        <div className={styles.instagramRail} aria-label="Nyota Springs Instagram preview">
          {instagramPosts.map((post, index) => {
            const style = {
              "--social-image": `url("${post.image}")`,
              "--social-rotation": rotations[index],
              "--social-index": index,
            } as CSSProperties;

            return (
              <a
                href={post.url}
                target="_blank"
                rel="noreferrer"
                className={styles.instagramCard}
                style={style}
                key={`${post.image}-${index}`}
                aria-label={`Open Nyota Springs Instagram post ${index + 1}`}
              >
                <span className={styles.instagramImage} aria-hidden="true" />
                <span className={styles.instagramOverlay} aria-hidden="true">
                  <InstagramIcon className={styles.instagramOverlayIcon} />
                </span>
              </a>
            );
          })}
        </div>
      </div>

      <footer className={styles.footer}>
        <div className={styles.footerGrid}>
          <div className={styles.brandColumn}>
            <Link href="/" className={styles.logoLink} aria-label="Nyota Springs home">
              <img
                className={styles.logo}
                src="/brand/nyota-logo-cream.png"
                alt="Nyota Springs Maasai Mara"
              />
            </Link>

            <p className={styles.brandCopy}>
              A small camp with a large soul in the heart of the Maasai Mara.
              Quiet, considered, and open to the landscape.
            </p>

            <div className={styles.socialButtons} aria-label="Nyota Springs social media">
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram">
                <InstagramIcon className={styles.socialIcon} />
              </a>
              <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" aria-label="Facebook">
                <FacebookIcon className={styles.socialIcon} />
              </a>
              <a href={TIKTOK_URL} target="_blank" rel="noreferrer" aria-label="TikTok">
                <TikTokIcon className={styles.socialIcon} />
              </a>
            </div>
          </div>

          <nav className={styles.footerColumn} aria-label="Discover Nyota Springs">
            <h3>Discover</h3>
            <span className={styles.headingRule} aria-hidden="true" />
            <Link href="/the-camp">The Camp</Link>
            <Link href="/accommodation">Accommodation</Link>
            <Link href="/experiences">Experiences</Link>
            <Link href="/conservation">Conservation</Link>
            <Link href="/gallery">Gallery</Link>
          </nav>

          <nav className={styles.footerColumn} aria-label="Plan your stay">
            <h3>Plan</h3>
            <span className={styles.headingRule} aria-hidden="true" />
            <Link href="/plan-your-stay">Reserve a Stay</Link>
            <Link href="/rates-packages">Rates &amp; Packages</Link>
            <Link href="/plan-your-stay#getting-here">Getting Here</Link>
            <Link href="/plan-your-stay#faqs">FAQs</Link>
            <Link href="/journal">Journal</Link>
          </nav>

          <div className={styles.footerColumn}>
            <h3>Contact</h3>
            <span className={styles.headingRule} aria-hidden="true" />

            <a className={styles.contactItem} href="tel:+254726622483">
              <span className={styles.contactIconWrap}>
                <PhoneIcon className={styles.contactIcon} />
              </span>
              <span>
                <small>Reservations</small>
                +254 726 622 483
              </span>
            </a>

            <a
              className={styles.contactItem}
              href="mailto:reservations@nyotasprings.com"
            >
              <span className={styles.contactIconWrap}>
                <MailIcon className={styles.contactIcon} />
              </span>
              <span>
                <small>Email us</small>
                reservations@nyotasprings.com
              </span>
            </a>

            <div className={styles.contactItem}>
              <span className={styles.contactIconWrap}>
                <PinIcon className={styles.contactIcon} />
              </span>
              <span>
                <small>Our location</small>
                Siana · Maasai Mara, Kenya
              </span>
            </div>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <p>© 2026 Nyota Springs. All rights reserved.</p>
          <div>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <span aria-hidden="true">|</span>
            <a href={FACEBOOK_URL} target="_blank" rel="noreferrer">
              Facebook
            </a>
            <span aria-hidden="true">|</span>
            <a href={TIKTOK_URL} target="_blank" rel="noreferrer">
              TikTok
            </a>
          </div>
        </div>
      </footer>
    </section>
  );
}
