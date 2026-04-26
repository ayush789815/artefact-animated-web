"use client";
import ASCIICanvas from "./ASCIICanvas";
import ShuffleText from "./ShuffleText";

/**
 * Hero structure mirrors the reference artefakt.mov markup:
 * <section relative, padded, full-height>
 *   <ASCIICanvas absolute-full, pointer-events-none />
 *   <grid absolute bottom>
 *     <div col-span-3 xl:col-span-2> FILM PRODUCTION. / REIMAGINED. </div>
 *     <h1 col-span-full md:col-start-5 md:col-end-13 lg:col-start-7 xl:col-start-8>
 *        artefakt.mov is a hybrid ...
 *     </h1>
 *   </grid>
 * </section>
 */
export default function Hero() {
  return (
    <section className="relative block px-[var(--margin)] py-[4rem] h-screen overflow-hidden">
      {/* ASCII Art Background - absolute fill, non-interactive */}
      <div className="absolute inset-0 block pointer-events-none">
        <ASCIICanvas />
      </div>

      {/* Bottom grid */}
      <div className="grid grid-cols-6 md:grid-cols-12 gap-[var(--gutter)] absolute bottom-[var(--margin)] left-0 w-full px-[var(--margin)] text-[11px] leading-[1.1] text-white">
        {/* Hero title */}
        <div className="col-span-3 xl:col-span-2 leading-[1.1]">
          <ShuffleText text="Film production." className="block" delay={1200} />
          <ShuffleText text="Reimagined." className="block" delay={1400} />
        </div>

        {/* Main description - h1 for semantics, matches reference */}
        <h1 className="col-span-full md:col-start-5 md:col-end-13 lg:col-start-7 xl:col-start-8 max-md:mt-10 leading-[1.2] font-normal normal-case">
          <ShuffleText
            text="artefakt.mov is a hybrid production company fusing high-end commercial work with a drive to explore the unconventional."
            delay={1600}
            className="uppercase"
          />
        </h1>
      </div>
    </section>
  );
}
