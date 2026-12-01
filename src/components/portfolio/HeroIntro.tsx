// HeroIntro.tsx
"use client";

import { useEffect, useState } from "react";

const message =
  "I build web applications from the interface to the data layer, bringing product design and engineering together.";

export function HeroIntro() {
  const [text, setText] = useState(message);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let index = 0;
    let intervalId: number | undefined;

    // Keep the complete text for layout, then type the visible copy once.
    setText("");

    const startId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        index += 1;
        setText(message.slice(0, index));

        if (index >= message.length && intervalId !== undefined) {
          window.clearInterval(intervalId);
        }
      }, 24);
    }, 180);

    return () => {
      window.clearTimeout(startId);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  return (
    <p
      aria-label={message}
      className="mb-7 grid max-w-[440px] text-[clamp(14px,1.1vw,16px)] leading-[1.85] text-foreground/75"
    >
      {/* Invisible copy reserves space so the paragraph won't jump as it types. */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1">
        {message}
      </span>

      <span aria-hidden="true" className="col-start-1 row-start-1">
        {text}
        {text.length < message.length && (
          <span className="hero-typewriter-caret" />
        )}
      </span>
    </p>
  );
}