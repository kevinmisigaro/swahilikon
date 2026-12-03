"use client";

import { useEffect, useState } from "react";

function remaining(target: number) {
  const ms = Math.max(0, target - Date.now());
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    days: String(Math.floor(ms / 86_400_000)),
    hours: pad(Math.floor(ms / 3_600_000) % 24),
    mins: pad(Math.floor(ms / 60_000) % 60),
  };
}

export function HomeCountdown({ targetIso, label }: { targetIso: string; label: string }) {
  const target = new Date(targetIso).getTime();
  // Null on the server and first client render so hydration matches.
  const [value, setValue] = useState<ReturnType<typeof remaining> | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValue(remaining(target));
    const id = setInterval(() => setValue(remaining(target)), 30_000);
    return () => clearInterval(id);
  }, [target]);

  const units = [
    { key: "days", label: "days" },
    { key: "hours", label: "hours" },
    { key: "mins", label: "mins" },
  ] as const;

  return (
    <div aria-label={label} className="flex flex-wrap gap-2.5">
      {units.map(({ key, label: unit }) => (
        <div
          key={key}
          className="min-w-16 rounded-xl bg-ink px-4 py-2.5 text-center text-cream"
        >
          <div className="font-comic text-3xl">{value ? value[key] : "--"}</div>
          <div className="text-xs font-semibold">{unit}</div>
        </div>
      ))}
    </div>
  );
}
