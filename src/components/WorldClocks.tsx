"use client";

import { useEffect, useState } from "react";
import "./clocks.css";

const locations = [
  ["India", "New Delhi", "Asia/Kolkata"],
  ["US", "New York", "America/New_York"],
  ["UK", "London", "Europe/London"],
].map(([country, city, timeZone]) => ({
  country, city,
  format: new Intl.DateTimeFormat("en-GB", {
    timeZone, hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23",
  }),
}));

function Dial({ hour, minute, second }: { hour: number; minute: number; second: number }) {
  return (
    <svg className="clock-face" viewBox="0 0 300 300" aria-hidden="true">
      {Array.from({ length: 60 }, (_, index) => (
        <g key={index} transform={`rotate(${index * 6} 82 150)`}>
          {index % 5 === 0 ? (
            <>
              <path d="M82 150V-12" stroke="#9696a0" strokeWidth=".5" opacity=".25" />
              <path d="M82 -26V-49" className="hour-mark" />
              <text x="82" y="-55" textAnchor="middle">{index / 5 || 12}</text>
            </>
          ) : <path d="M82 -24V-31" stroke="#96969e" strokeWidth="1" />}
        </g>
      ))}
      <g className="hand" transform={`rotate(${hour * 30 + minute / 2} 82 150)`}>
        <path d="M82 150V81" />
        <path d="M82 105V85" />
      </g>
      <g className="hand" transform={`rotate(${minute * 6 + second / 10} 82 150)`}>
        <path d="M82 150V13" />
        <path d="M82 68V18" />
      </g>
      <path className="seconds" d="M82 179V-27" stroke="#ff9800" strokeWidth="1.3"
        transform={`rotate(${second * 6} 82 150)`} />
      <circle className="pin" cx="82" cy="150" r="11" fill="white" />
      <circle cx="82" cy="150" r="2.7" fill="#ff9800" />
    </svg>
  );
}

export default function WorldClocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    let timer: number;
    function tick() {
      window.clearTimeout(timer);
      if (document.hidden) return;
      setNow(new Date());
      timer = window.setTimeout(tick, 1000 - Date.now() % 1000);
    }
    tick();
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, []);

  return (
    <section id="time-zones" aria-labelledby="clock-title">
      <h2 id="clock-title">Local time</h2>
      <div className="clocks">
        {locations.map(({ country, city, format }) => {
          const local = now ? format.format(now) : "00:00:00";
          const [hour, minute, second] = local.split(":").map(Number);
          return (
            <div key={city} className="clock">
              <Dial hour={hour} minute={minute} second={second} />
              <time dateTime={now ? local : undefined}>
                <span>{now ? local.slice(0, 2) : "--"}</span>
                {now ? local.slice(3, 5) : "--"}
                <i />
              </time>
              <h3>{city} <span>{country}</span></h3>
            </div>
          );
        })}
      </div>
    </section>
  );
}
