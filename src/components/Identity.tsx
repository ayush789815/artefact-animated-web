import FadeIn from "./FadeIn";
import Suptitle from "./Suptitle";

export default function Identity() {
  return (
    <section id="about" className="my-[6rem] md:my-[10rem]">
      <Suptitle left="Our identity" number="02" />

      <FadeIn direction="up" duration={800}>
        <div className="px-[var(--margin)] grid grid-cols-6 md:grid-cols-12 gap-[var(--gutter)] group">
          <div className="col-span-6 md:col-span-7 xl:col-span-8 transition-all duration-500 group-hover:translate-y-1">
            <h2 className="heading-xl text-[2rem] sm:text-[2.75rem] md:text-[4rem] xl:text-[5rem] tracking-[-0.02em] transition-colors duration-300 group-hover:text-blue">
              Camera or Code?
              <br />
              A hybrid film
              <br />
              production
            </h2>
          </div>
          <div className="col-span-6 md:col-span-5 xl:col-span-4 text-white/60 body-12 flex flex-col gap-y-[1.5rem] mt-[1rem] md:mt-0 transition-colors duration-300 group-hover:text-white/80">
            <p className="transition-all duration-300 hover:translate-x-2">Visual Engineering</p>
            <p className="transition-all duration-300 hover:translate-x-2">Expertise</p>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
