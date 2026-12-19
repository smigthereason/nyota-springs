"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { navigationItems } from "@/data/navigation";
import MobileMenu from "./MobileMenu";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.7" r="1" className="social-icon__fill" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M13.7 20v-7h2.4l.4-2.8h-2.8V8.4c0-.8.2-1.4 1.4-1.4h1.5V4.5c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.1H8.2V13h2.5v7h3z" className="social-icon__fill" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M15.3 4.5c.5 1.5 1.4 2.4 2.9 2.9v2.7a7.6 7.6 0 0 1-2.9-.8v5.4a5.2 5.2 0 1 1-4.5-5.1v2.8a2.5 2.5 0 1 0 1.8 2.4V4.5h2.7z" className="social-icon__fill" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.2 3.8 4.8 5.7c-.5.4-.7 1.2-.4 1.8 2.5 5.7 6.4 9.6 12.1 12.1.6.3 1.4.1 1.8-.4l1.9-2.4c.4-.5.4-1.2 0-1.6l-3.1-2.3c-.4-.3-1-.3-1.4.1l-1.4 1.4a14 14 0 0 1-4.7-4.7L11 8.3c.4-.4.4-1 .1-1.4L8.8 3.8c-.4-.5-1.1-.5-1.6 0Z" />
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    window.requestAnimationFrame(() => menuButtonRef.current?.focus());
  }, []);

  useEffect(() => {
    let frame = 0;

    const updateHeader = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 64);
      });
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateHeader);
    };
  }, []);

  return (
    <>
      <header className={`site-header${isScrolled ? " site-header--scrolled" : ""}`}>
        <div className="site-header__utility-row">
          <div className="site-header__left">
            <div className="site-header__socials" aria-label="Social media">
              <a data-spring="" href="https://www.instagram.com/nyotasprings?igsi=MXIwMXEzamxkOGZyMw%3D%3D" target="_blank" rel="noreferrer" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a data-spring="" href="https://www.facebook.com/profile.php?id=61590091120423" target="_blank" rel="noreferrer" aria-label="Facebook">
                <FacebookIcon />
              </a>
              <a data-spring="" href="https://www.tiktok.com/@nyotaspringscampmara?_r=1&_t=ZS-99RfZPffxFR" target="_blank" rel="noreferrer" aria-label="TikTok">
                <TikTokIcon />
              </a>
            </div>

            <a className="site-header__phone" href="tel:+254726622483">
              <PhoneIcon />
              <span>+254 726 622 483</span>
            </a>
          </div>

          <Link href="/" className="site-header__brand" aria-label="Nyota Springs home">
            <Image
              src="/brand/nyota-logo-cream.png"
              data-nyota-main-logo="true"
              alt="Nyota Springs, Maasai Mara"
              width={740}
              height={156}
              priority
              unoptimized
            />
              <span className="nyota-logo-subtitle" aria-hidden="true">MAASAI MARA</span>
          </Link>

          <div className="site-header__actions">
            <Link data-spring="" href="/plan-your-stay" className="site-header__reserve">
              Reservation
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              className="site-header__menu-button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <span className="site-header__menu-lines" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>

        <nav className="site-header__nav-row" aria-label="Primary navigation">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </>
  );
}
