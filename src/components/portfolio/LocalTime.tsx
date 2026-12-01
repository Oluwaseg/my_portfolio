"use client";

import { useEffect, useState } from "react";

export function LocalTime() {
  const [time, setTime] = useState("—");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Africa/Lagos",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    const updateTime = () => {
      setTime(`${formatter.format(new Date())} WAT`);
    };

    updateTime();
    const intervalId = window.setInterval(updateTime, 60_000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return <span>{time}</span>;
}

export function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return <>{year ?? "—"}</>;
}
