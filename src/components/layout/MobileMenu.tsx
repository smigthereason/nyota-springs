"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { navigationItems } from "@/data/navigation";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

const focusableSelector =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function Icon({ type }: { type: "pin" | "phone" | "mail" }) {
  if (type === "pin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s6-5.5 6-11a6 6 0 1 0-12 0c0 5.5 6 11 6 11Z" />
        <circle cx="12" cy="10" r="2" />
      </svg>
    );
  }
  if (type === "phone") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.2 3.8 4.8 5.7c-.5.4-.7 1.2-.4 1.8 2.5 5.7 6.4 9.6 12.1 12.1.6.3 1.4.1 1.8-.4l1.9-2.4c.4-.5.4-1.2 0-1.6l-3.1-2.3c-.4-.3-1-.3-1.4.1l-1.4 1.4a14 14 0 0 1-4.7-4.7L11 8.3c.4-.4.4-1 .1-1.4L8.8 3.8c-.4-.5-1.1-.5-1.6 0Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;
      const elements = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(focusableSelector),
      );
      if (!elements.length) return;

      const first = elements[0];
      const last = elements[elements.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="menu-overlay" role="dialog" aria-modal="true" aria-label="Site navigation">
      <button className="menu-overlay__backdrop" type="button" onClick={onClose} aria-label="Close navigation menu" />

      <aside ref={panelRef} className="menu-drawer">
        <div className="menu-drawer__header">
          <Link href="/" className="menu-drawer__brand" onClick={onClose}>
            <Image
              src="/brand/nyota-logo-cream.png"
              alt="Nyota Springs"
              width={740}
              height={156}
            />
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            className="menu-drawer__close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <span />
            <span />
          </button>
        </div>

        <nav className="menu-drawer__nav" aria-label="Menu navigation">
          {navigationItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={onClose}
              aria-current={pathname === item.href ? "page" : undefined}>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <section className="menu-drawer__contact" aria-labelledby="menu-contact-title">
          <h2 id="menu-contact-title">Contact Us</h2>
          <p><Icon type="pin" /><span>Siana, Maasai Mara, Kenya</span></p>
          <a href="tel:+254726622483"><Icon type="phone" /><span>+254 726 622 483</span></a>
          <a href="mailto:reservations@nyotasprings.com"><Icon type="mail" /><span>reservations@nyotasprings.com</span></a>
        </section>

        <section className="menu-drawer__follow" aria-labelledby="menu-follow-title">
          <h2 id="menu-follow-title">Follow Us</h2>
          <div>
            <a data-spring="" href="https://www.facebook.com/profile.php?id=61590091120423" target="_blank" rel="noreferrer" aria-label="Facebook">f</a>
            <a data-spring="" href="https://www.instagram.com/nyotasprings?igsi=MXIwMXEzamxkOGZyMw%3D%3D" target="_blank" rel="noreferrer" aria-label="Instagram">in</a>
            <a data-spring="" href="https://www.tiktok.com/@nyotaspringscampmara?_r=1&_t=ZS-99RfZPffxFR" target="_blank" rel="noreferrer" aria-label="TikTok">♪</a>
          </div>
        </section>
      </aside>
    </div>
  );
}
