"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { kenyaToday, nextDay, validStay } from "@/data/enquiry";

function Counter({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="hero-booking__counter-block">
      <span className="hero-booking__label">{label}</span>
      <div className="hero-booking__counter" aria-label={`${label} count`}>
        <button
          type="button"
          onClick={() => onChange(Math.max(label === "Adult" ? 1 : 0, value - 1))}
          aria-label={`Decrease ${label.toLowerCase()}`}
        >
          −
        </button>
        <span>{value}</span>
        <button
          type="button"
          onClick={() => onChange(Math.min(100, value + 1))}
          aria-label={`Increase ${label.toLowerCase()}`}
        >
          +
        </button>
      </div>
    </div>
  );
}

function DateField({ label, value, min, onChange }: { label: string; value: string; min: string; onChange: (value: string) => void }) {
  const display = value ? value.split("-").reverse().join("/") : "dd/mm/yyyy";
  return (
    <label className="hero-booking__field">
      <span className="hero-booking__label">{label}</span>
      <span className="hero-booking__date-shell">
        <span className="hero-booking__date-display" aria-hidden="true">{display}</span>
        <svg className="hero-booking__calendar" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18"/></svg>
        <input className="hero-booking__date" type="date" min={min} value={value} onChange={event => onChange(event.target.value)} required aria-label={`${label} date`} />
      </span>
    </label>
  );
}

export default function BookingPanel() {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const today = kenyaToday();
  const minCheckOut = nextDay(checkIn) || nextDay(today);

  const handleCheckIn = (value: string) => {
    setCheckIn(value);

    if (checkOut && value && checkOut <= value) {
      setCheckOut("");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validStay(checkIn, checkOut, today)) return;

    const params = new URLSearchParams({
      checkIn,
      checkOut,
      adults: `${adults}`,
      children: `${children}`,
    });

    router.push(`/plan-your-stay?${params.toString()}#enquiry`);
  };

  return (
    <form className="hero-booking" aria-label="Reservation search" onSubmit={handleSubmit}>
      <DateField label="Check In" value={checkIn} min={today} onChange={handleCheckIn} />
      <DateField label="Check Out" value={checkOut} min={minCheckOut} onChange={setCheckOut} />

      <Counter label="Adult" value={adults} onChange={setAdults} />
      <Counter label="Child" value={children} onChange={setChildren} />

      <div className="hero-booking__action">
        <button type="submit">Enquire</button>
      </div>
    </form>
  );
}
