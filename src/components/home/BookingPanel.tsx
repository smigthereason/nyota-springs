"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";

function formatDateInput(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(dateString: string, days: number) {
  if (!dateString) return "";
  const date = new Date(`${dateString}T00:00:00`);
  date.setDate(date.getDate() + days);
  return formatDateInput(date);
}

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
          onClick={() => onChange(value + 1)}
          aria-label={`Increase ${label.toLowerCase()}`}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default function BookingPanel() {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);

  const today = useMemo(() => formatDateInput(new Date()), []);
  const minCheckOut = checkIn ? addDays(checkIn, 1) : today;

  const handleCheckIn = (value: string) => {
    setCheckIn(value);

    if (checkOut && value && checkOut <= value) {
      setCheckOut("");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const params = new URLSearchParams({
      checkIn,
      checkOut,
      adults: `${adults}`,
      children: `${children}`,
    });

    router.push(`/plan-your-stay?${params.toString()}`);
  };

  return (
    <form className="hero-booking" aria-label="Reservation search" onSubmit={handleSubmit}>
      <label className="hero-booking__field">
        <span className="hero-booking__label">Check In</span>
        <input
          className="hero-booking__date"
          type="date"
          min={today}
          value={checkIn}
          onChange={(event) => handleCheckIn(event.target.value)}
          required
          aria-label="Check in date"
        />
      </label>

      <label className="hero-booking__field">
        <span className="hero-booking__label">Check Out</span>
        <input
          className="hero-booking__date"
          type="date"
          min={minCheckOut}
          value={checkOut}
          onChange={(event) => setCheckOut(event.target.value)}
          required
          aria-label="Check out date"
        />
      </label>

      <Counter label="Adult" value={adults} onChange={setAdults} />
      <Counter label="Child" value={children} onChange={setChildren} />

      <div className="hero-booking__action">
        <button type="submit">Check Now</button>
      </div>
    </form>
  );
}
