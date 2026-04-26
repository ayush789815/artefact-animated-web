import FadeIn from "./FadeIn";
import Suptitle from "./Suptitle";

export default function TextReveal() {
  return (
    <section className="my-[6rem] md:my-[10rem]">
      <Suptitle left="Expertise" number="03" right="From vision to screen" />

      <FadeIn className="px-[var(--margin)] group" direction="up" duration={1000}>
        <p className="heading-xl text-[1.5rem] sm:text-[2rem] md:text-[2.5rem] xl:text-[2.75rem] tracking-[-0.02em] text-center leading-[1] transition-all duration-500 group-hover:text-blue">
          WE SHOOT. WE PRODUCE. WE FINISH. COMMERCIALS MADE FROM PASSION.
        </p>
      </FadeIn>
    </section>
  );
}
