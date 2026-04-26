"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import ShuffleText from "./ShuffleText";

interface WorkCard {
  title: string;
  client: string;
  type: string;
  date: string;
  gradient: string;
  video: string;
  href: string;
}

interface VideoRef {
  video: HTMLVideoElement | null;
  isInView: boolean;
}

const WORKS: WorkCard[] = [
  {
    title: "Käsy",
    client: "McDonalds",
    type: "Commercial",
    date: "2025",
    gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
    video: "/VIDEO1.mp4",
    href: "#",
  },
  {
    title: "Trailer",
    client: "Generali",
    type: "Commercial",
    date: "2025",
    gradient: "linear-gradient(135deg, #0d1b2a 0%, #1b2838 50%, #2d4059 100%)",
    video: "/VIDEO2.mp4",
    href: "#",
  },
  {
    title: "Wenn das Liebe ist",
    client: "Nina Chuba",
    type: "Music Video",
    date: "2024",
    gradient: "linear-gradient(135deg, #2d1b69 0%, #1a1a40 50%, #3d2c8d 100%)",
    video: "/VIDEO3.mp4",
    href: "#",
  },
  {
    title: "Marder",
    client: "Europa",
    type: "Commercial",
    date: "2025",
    gradient: "linear-gradient(135deg, #1a3c34 0%, #0e2f44 50%, #1a5c4e 100%)",
    video: "/VIDEO4.mp4",
    href: "#",
  },
  {
    title: "200",
    client: "arteLAB",
    type: "Fashion",
    date: "2024",
    gradient: "linear-gradient(135deg, #3d0c11 0%, #2b0a0a 50%, #5a1a1a 100%)",
    video: "/VIDEO5.mp4",
    href: "#",
  },
  {
    title: "HUF x Bonkers",
    client: "HUF",
    type: "Commercial",
    date: "2024",
    gradient: "linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 50%, #0a0a0a 100%)",
    video: "/VIDEO6.mp4",
    href: "#",
  },
];

export default function Works() {
  const [activeIndex, setActiveIndex] = useState(0);
  const cardsRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const videoRefsMap = useRef<Map<number, VideoRef>>(new Map());

  const handleVideoPlayback = useCallback(() => {
    if (!cardsRef.current) return;
    const cards = cardsRef.current.querySelectorAll(".works-card");

    cards.forEach((card, i) => {
      const rect = card.getBoundingClientRect();
      const videoElement = card.querySelector("video") as HTMLVideoElement;
      
      if (!videoElement) return;

      // Video is in viewport
      const isInView = rect.top < window.innerHeight * 0.6 && rect.bottom > 0;
      
      if (isInView) {
        // Check if video should be playing (card is in focus)
        const isActive = rect.top < window.innerHeight * 0.5 && rect.bottom > 0;
        if (isActive) {
          videoElement.play().catch(() => {});
          setActiveIndex(i);
        } else {
          videoElement.pause();
        }
      } else {
        videoElement.pause();
      }

      // Darken overlay as card scrolls away
      const overlay = card.querySelector(".works-card-overlay") as HTMLElement;
      if (overlay) {
        const scrollProgress = Math.max(0, Math.min(1, -rect.top / rect.height));
        overlay.style.opacity = String(scrollProgress * 0.7);
      }
    });
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleVideoPlayback, { passive: true });
    // Initial check
    handleVideoPlayback();
    return () => window.removeEventListener("scroll", handleVideoPlayback);
  }, [handleVideoPlayback]);

  const active = WORKS[activeIndex];

  return (
    <section id="works" className="relative w-full z-[1]">
      {/* Sticky Header Overlay */}
      <div
        ref={headerRef}
        className="sticky top-0 w-full h-screen uppercase pointer-events-none z-[1]"
      >
        {/* Top Row */}
        <div className="absolute top-[4rem] left-0 w-full px-[var(--margin)] flex justify-between items-start body-12">
          <div className="text-white/60">
            <ShuffleText
              text={`${String(activeIndex + 1).padStart(2, "0")}`}
              triggerOnView={false}
              delay={0}
              key={`num-${activeIndex}`}
            />
          </div>
          <div className="flex gap-x-[10px] items-center">
            <span className="w-[6px] h-[6px] bg-white -mt-[2px]" />
            <ShuffleText text="Selected works" />
          </div>
          <div className="text-white/60 flex gap-x-[5px]">
            <span>/</span>
            <span>{String(WORKS.length).padStart(2, "0")}</span>
          </div>
        </div>

        {/* Bottom Row - Project Info */}
        <div className="absolute bottom-[var(--margin)] left-0 w-full px-[var(--margin)] flex justify-between items-end">
          {/* Large Project Title */}
          <div
            className="heading-big text-[11vw] xl:text-[9rem] leading-[0.95] transition-opacity duration-500"
            key={`title-${activeIndex}`}
          >
            <ShuffleText
              text={active.title}
              triggerOnView={false}
              delay={0}
              duration={500}
              key={`shuffle-${activeIndex}`}
            />
          </div>

          {/* Meta Info */}
          <div className="flex flex-col gap-y-[10px] text-right body-12">
            <div>
              <div className="text-white/60">Clients</div>
              <ShuffleText
                text={active.client}
                triggerOnView={false}
                delay={100}
                duration={400}
                key={`client-${activeIndex}`}
              />
            </div>
            <div>
              <div className="text-white/60">Type</div>
              <ShuffleText
                text={active.type}
                triggerOnView={false}
                delay={150}
                duration={400}
                key={`type-${activeIndex}`}
              />
            </div>
            <div>
              <div className="text-white/60">Date</div>
              <ShuffleText
                text={active.date}
                triggerOnView={false}
                delay={200}
                duration={400}
                key={`date-${activeIndex}`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Stacked Cards */}
      <div ref={cardsRef} className="relative -mt-[100vh]">
        {WORKS.map((work, i) => (
          <a
            key={i}
            href={work.href}
            className="works-card sticky top-0 block w-full h-screen overflow-hidden group"
          >
            {/* Gradient Fallback */}
            <div
              className="absolute top-0 left-0 w-full h-full transition-opacity duration-500"
              style={{ background: work.gradient }}
            />
            
            {/* Video Background */}
            <video
              className="absolute top-0 left-0 w-full h-full object-cover z-[2] transition-opacity duration-300"
              muted
              loop
              playsInline
              preload="metadata"
              onPlay={(e) => {
                (e.target as HTMLVideoElement).style.opacity = "1";
              }}
              onPause={(e) => {
                (e.target as HTMLVideoElement).style.opacity = "0.5";
              }}
            >
              <source src={work.video} type="video/mp4" />
            </video>

            {/* Enhanced Overlay with smooth transitions */}
            <div className="works-card-overlay absolute top-0 left-0 w-full h-full bg-black opacity-0 pointer-events-none z-[3] transition-opacity duration-300" />
            
            {/* Subtle light effect on hover */}
            <div className="absolute top-0 left-0 w-full h-full bg-white opacity-0 group-hover:opacity-5 transition-opacity duration-300 z-[2]" />
          </a>
        ))}
      </div>

      {/* See All Works Button */}
      <div className="w-full pt-[var(--margin)] px-[var(--margin)]">
        <a
          href="#"
          className="relative block w-full body-12 text-center py-[1.25rem] bg-grey hover:bg-blue text-white transition-colors duration-[350ms]"
        >
          See all works
        </a>
      </div>
    </section>
  );
}
