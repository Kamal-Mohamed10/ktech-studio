"use client";

import { useState } from "react";

/** Interactive booking widget for the concept site. Nothing is sent or stored. */
export function BookingDemo({ services }: { services: { name: string; price: string; time: string }[] }) {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const times = ["10:00", "11:30", "1:00", "2:30", "4:00", "5:30", "7:00"];
  const [service, setService] = useState(services[0].name);
  const [day, setDay] = useState("Thu");
  const [time, setTime] = useState("2:30");
  const [confirmed, setConfirmed] = useState(false);
  const chosen = services.find((s) => s.name === service)!;

  const chip = (active: boolean) =>
    `rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ${
      active ? "border-[#C8A15A] bg-[#C8A15A] text-[#111]" : "border-white/15 text-[#F2E9DC]/80 hover:border-[#C8A15A]/60"
    }`;

  return (
    <div className="rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 sm:p-8">
      <fieldset>
        <legend className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8A15A]">1 · Service</legend>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {services.map((s) => (
            <button
              key={s.name}
              type="button"
              aria-pressed={service === s.name}
              onClick={() => {
                setService(s.name);
                setConfirmed(false);
              }}
              className={`${chip(service === s.name)} flex justify-between text-left`}
            >
              <span>{s.name}</span>
              <span className="opacity-70">{s.price}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8A15A]">2 · Day</legend>
        <div className="mt-3 grid grid-cols-6 gap-2">
          {days.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={day === d}
              onClick={() => {
                setDay(d);
                setConfirmed(false);
              }}
              className={chip(day === d)}
            >
              {d}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-7">
        <legend className="text-xs font-bold uppercase tracking-[0.2em] text-[#C8A15A]">3 · Time</legend>
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-7">
          {times.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={time === t}
              onClick={() => {
                setTime(t);
                setConfirmed(false);
              }}
              className={chip(time === t)}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[#F2E9DC]/80">
          <span className="font-semibold text-[#F2E9DC]">{service}</span> · {day} at {time} · {chosen.time} ·{" "}
          <span className="text-[#C8A15A]">{chosen.price}</span>
        </p>
        <button
          type="button"
          onClick={() => setConfirmed(true)}
          className="rounded-lg bg-[#C8A15A] px-6 py-3.5 font-bold uppercase tracking-[0.1em] text-[#111] hover:bg-[#D9B46D]"
        >
          Confirm booking
        </button>
      </div>
      <p role="status" aria-live="polite" className="mt-4 text-sm text-[#C8A15A] empty:hidden">
        {confirmed
          ? "Demo only — no appointment was booked. On a real website, this would connect to the shop's booking calendar."
          : ""}
      </p>
    </div>
  );
}
