"use client";
import FadeIn from "./FadeIn";
import ShuffleText from "./ShuffleText";

interface Service {
  title: string;
  number: string;
  items: string[];
}

const SERVICES: Service[] = [
  {
    title: "Creative Direction",
    number: "(01)",
    items: [
      "Concept Development",
      "Creative Consulting & Oversight",
      "Talent Curation",
      "Visual Direction",
    ],
  },
  {
    title: "Production",
    number: "(02)",
    items: [
      "International Production Network",
      "Cross-Border Production",
      "Scalable Production Frameworks",
      "Risk & Legal Oversight",
      "End-to-End Production Management",
    ],
  },
  {
    title: "Post",
    number: "(03)",
    items: [
      "Editorial & Offline",
      "Color & Online",
      "VFX & Compositing",
      "AI-Enhanced Post Workflows",
      "Mastering & Delivery",
    ],
  },
  {
    title: "Hybrid approach",
    number: "(04)",
    items: [
      "Full AI & Hybrid Production Models",
      "Continuous AI Workflow Optimization",
      "AI Integration Strategy",
      "AI & Rights Advisory",
    ],
  },
];

export default function Services() {
  return (
    <section className="mt-[6rem] md:mt-[10rem]">
      <div className="px-[var(--margin)]">
        {SERVICES.map((service, i) => (
          <FadeIn key={i} delay={i * 100} direction="up" duration={600}>
            <div className="group grid grid-cols-6 md:grid-cols-12 gap-[var(--gutter)] py-[1.5rem] border-b border-white/[0.16] transition-all duration-300 hover:border-white/30 hover:bg-white/[0.02]">
              {/* Title */}
              <div className="col-span-6 md:col-span-3 xl:col-span-2 flex flex-col">
                <ShuffleText
                  text={service.title}
                  className="heading-xs text-[1rem] md:text-[1.125rem] leading-[1] transition-colors duration-300 group-hover:text-blue"
                />
                <span className="text-white/60 body-12 mt-[0.5rem] transition-colors duration-300 group-hover:text-white/80">
                  <ShuffleText text={service.number} />
                </span>
              </div>

              {/* Content */}
              <div className="col-span-6 md:col-span-5 xl:col-span-4 text-white/70 body-12 leading-[1.4] transition-colors duration-300 group-hover:text-white">
                {service.items.map((item, j) => (
                  <p key={j} className="mb-[0.3rem] transition-all duration-300 group-hover:translate-x-1">
                    <ShuffleText text={item} delay={j * 50} />
                  </p>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
