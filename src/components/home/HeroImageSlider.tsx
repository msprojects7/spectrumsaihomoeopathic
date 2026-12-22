"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const HERO_SLIDES = [
  {
    src: "/images/homepage-images-herosection/doctor-homepage-carousel-4x3-updated-doctors/02-child-and-parent-consultation.jpg",
    alt: "Pediatric and family consultation at Spectrum Sai Homoeo Multi-Specialty Clinic",
  },
  {
    src: "/images/homepage-images-herosection/doctor-homepage-carousel-4x3-updated-doctors/03-middle-aged-woman-consultation.jpg",
    alt: "Personalized women's health consultation at Spectrum Sai Homoeo Multi-Specialty Clinic",
  },
  {
    src: "/images/homepage-images-herosection/doctor-homepage-carousel-4x3-updated-doctors/01-elderly-woman-consultation.jpg",
    alt: "Senior patient consultation at Spectrum Sai Homoeo Multi-Specialty Clinic",
  },
];

export function HeroImageSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [prefersReduced]);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#dce7df] bg-[#F4F7F4] shadow-[0_24px_60px_-20px_rgba(16,44,70,0.22)] sm:aspect-[5/4] sm:rounded-[2.5rem] sm:rounded-tr-[5.5rem]">
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.src}
            aria-hidden={!isActive}
            className={cn(
              "absolute inset-0 transition-all duration-1000 ease-out",
              isActive
                ? "z-10 scale-100 opacity-100"
                : "z-0 scale-[1.03] opacity-0"
            )}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={idx === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
        );
      })}
    </div>
  );
}
