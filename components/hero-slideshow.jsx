"use client";

import { useEffect, useState } from "react";

export default function HeroSlideshow({ images, children }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % images.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <div className="absolute inset-0">
        {images.map((image, index) => (
          <div
            key={image}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-[1400ms] ${
              activeIndex === index ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(23,20,17,0.9),rgba(23,20,17,0.45),rgba(23,20,17,0.82))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(209,181,117,0.24),transparent_32%)]" />
      <div className="container relative py-24 sm:py-32 lg:py-36">{children}</div>
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-2">
        {images.map((image, index) => (
          <span
            key={image}
            className={`h-2.5 rounded-full transition-all ${
              activeIndex === index
                ? "w-10 bg-gold"
                : "w-2.5 bg-paper/35"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
