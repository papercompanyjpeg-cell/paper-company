"use client";

import { useEffect, useState } from "react";

export default function Countdown({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    function update() {
      const diff = new Date(targetDate).getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    }
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex gap-4 items-end">
      {[
        { label: "DAYS", value: pad(timeLeft.days) },
        { label: "HRS", value: pad(timeLeft.hours) },
        { label: "MIN", value: pad(timeLeft.minutes) },
        { label: "SEC", value: pad(timeLeft.seconds) },
      ].map(({ label, value }) => (
        <div key={label} className="text-center">
          <div className="text-3xl font-mono tabular-nums text-black leading-none">
            {value}
          </div>
          <div className="text-[9px] font-mono text-gray-400 uppercase tracking-widest mt-1">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}
