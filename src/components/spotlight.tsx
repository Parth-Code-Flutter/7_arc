"use client";
import { useEffect } from "react";

/** Moves the soft glow on `.card` elements to follow the pointer. */
export function Spotlight() {
  useEffect(() => {
    function move(event: PointerEvent) {
      const card = (event.target as Element | null)?.closest?.<HTMLElement>(".card");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - box.left}px`);
      card.style.setProperty("--my", `${event.clientY - box.top}px`);
    }
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, []);
  return null;
}
