"use client";
import { useEffect, useState } from "react";

const phrases = [
  "modern websites.",
  "powerful web applications.",
  "eCommerce experiences.",
  "smart business solutions.",
  "AI-powered automation."
];

export default function Typewriter() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visible, setVisible] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex];
    let delay = deleting ? 42 : 82;

    if (!deleting && visible === current) delay = 1500;
    if (deleting && visible === "") delay = 350;

    const timer = window.setTimeout(() => {
      if (!deleting && visible === current) {
        setDeleting(true);
      } else if (deleting && visible === "") {
        setDeleting(false);
        setPhraseIndex((index) => (index + 1) % phrases.length);
      } else {
        setVisible(current.slice(0, visible.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [visible, deleting, phraseIndex]);

  return (
    <span className="typewriter-line" aria-label={phrases[phraseIndex]}>
      {visible}<span className="typewriter-cursor" aria-hidden="true">|</span>
    </span>
  );
}
