"use client";

import Link from "next/link";
import { useState } from "react";

function Counter({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <div className="hero-booking__counter-block">
      <span className="hero-booking__label">{label}</span>
      <div className="hero-booking__counter" aria-label={`${label} count`}>
        <button type="button" onClick={() => onChange(Math.max(0, value - 1))} aria-label={`Decrease ${label.toLowerCase()}`}>
          −
        </button>
        <span>{value}</span>
        <button type="button" onClick={() => onChange(value + 1)} aria-label={`Increase ${label.toLowerCase()}`}>
          +
        </button>
      </div>
    </div>
  );
}

export default function BookingPanel() {
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(1);

  return (
    <div className="hero-booking" aria-label="Reservation search">
      <div className="hero-booking__field">
        <span className="hero-booking__label">Check In</span>
        <span className="hero-booking__value">15 Sep 2026</span>
      </div>
      <div className="hero-booking__field">
        <span className="hero-booking__label">Check Out</span>
        <span className="hero-booking__value">18 Sep 2026</span>
      </div>
      <Counter label="Adult" value={adults} onChange={setAdults} />
      <Counter label="Child" value={children} onChange={setChildren} />
      <div className="hero-booking__action">
        <Link href="/plan-your-stay">Check Now</Link>
      </div>
    </div>
  );
}
