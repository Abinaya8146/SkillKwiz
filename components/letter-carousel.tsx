"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface CarouselSlide {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

const slides: CarouselSlide[] = [
  {
    title: "Hiring Simplified",
    description: "Connect verified skills with the right opportunities",
    image: "/images/homepage/Carousel/Skill Library.jpg",
    imageAlt: "Educational books, graduation medal and certificate",
  },
  {
    title: "Skill Assessment",
    description: "Evaluate your knowledge with comprehensive skill tests",
    image: "/images/homepage/Carousel/Drivers License.jpg",
    imageAlt: "Skill assessment identification card",
  },
  {
    title: "Quiz Excellence",
    description: "Interactive quizzes designed to help demonstrate your skills",
    image: "/images/homepage/Carousel/Pick - Laptop.jpg",
    imageAlt: "Laptop used for an online skills quiz",
  },
  {
    title: "Secure Assessments",
    description: "A trusted, focused environment for skills assessment",
    image: "/images/homepage/Carousel/Secure Center.jpg",
    imageAlt: "Secure skills assessment environment",
  },
];

export default function LetterCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCurrentSlide((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section
      aria-label="SkillKwiz highlights"
      className="mx-auto w-full max-w-[1440px] px-1 py-0"
    >
      <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
        <div className="relative h-[360px] sm:h-[370px] lg:h-[470px]">
          <div
            className="flex h-full w-full transition-transform duration-700 ease-in-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {slides.map((slide, index) => (
            <div
              key={slide.title}
              className="relative h-full w-full shrink-0"
              aria-hidden={index !== currentSlide}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={index === 0}
                sizes="(max-width: 640px) 94vw, (max-width: 1024px) 96vw, 1440px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/10" />
              <div className="absolute inset-y-0 left-[22%] flex items-center sm:left-[29%]">
                <div>
                  <h1 className="text-balance text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl md:text-5xl lg:text-[3.5rem]">
                    <span className="bg-[linear-gradient(90deg,#3e73cf_0%,#8f9592_45%,#b3b744_70%,#f6c648_100%)] bg-clip-text text-transparent">
                      {slide.title}
                    </span>
                  </h1>
                  <p className="sr-only">{slide.description}</p>
                </div>
              </div>
            </div>
            ))}
          </div>

          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous slide"
            className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[#164d83] shadow-md transition hover:bg-[#164d83] hover:text-white sm:left-4 sm:p-3"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[#164d83] shadow-md transition hover:bg-[#164d83] hover:text-white sm:right-4 sm:p-3"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          <div
            className="absolute bottom-4 left-0 right-0 z-20 flex justify-center gap-3"
            aria-label="Choose a slide"
          >
            {slides.map((slide, index) => (
              <button
                key={slide.title}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                aria-current={index === currentSlide ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "w-8 bg-[#d92f36]"
                    : "w-2.5 bg-slate-300 hover:bg-slate-500"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
