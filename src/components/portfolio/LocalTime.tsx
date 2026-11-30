"use client";

import { useEffect, useState } from "react";

export function LocalTime() {
  const [time, setTime] = useState("—");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });

    const updateTime = () => {
      setTime(`${formatter.format(new Date())} NY`);
    };

    updateTime();
    const intervalId = window.setInterval(updateTime, 60_000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  return <span>{time}</span>;
}
