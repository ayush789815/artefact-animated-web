"use client";
import ShuffleText from "./ShuffleText";

export default function Footer() {
  return (
    <>
      <footer
        id="contact"
        className="relative flex items-end pb-[var(--margin)] min-h-screen"
      >
        <div className="w-full px-[var(--margin)] grid grid-cols-6 md:grid-cols-12 gap-[var(--gutter)] body-12">
          {/* Company Info */}
          <div className="col-span-6 md:col-span-4 leading-[1.4]">
            <h2 className="heading-xs text-[1rem] mb-[1rem]">
              ARTEFAKT.MOV GMBH
            </h2>
            <p>
              Vilbeler Landstraße 36
              <br />
              60386 Frankfurt
            </p>
            <br />
            <p className="mb-[0.5rem]">Get in touch</p>
            <a
              href="mailto:info@artefakt.mov"
              className="text-white hover:text-blue transition-colors duration-[350ms]"
            >
              <ShuffleText text="info@artefakt.mov" />
            </a>
          </div>

          {/* Links */}
          <div className="col-span-3 md:col-span-4 flex flex-col gap-y-[0.5rem]">
            <a
              href="#"
              className="link-highlight text-white w-fit"
            >
              <ShuffleText text="Legals" />
            </a>
          </div>

          {/* Credit */}
          <div className="col-span-3 md:col-span-4 text-right text-white/60">
            <p>
              Website by{" "}
              <a href="#" className="text-white hover:text-blue transition-colors duration-[350ms]">
                T. Monavon
              </a>{" "}
              &{" "}
              <a href="#" className="text-white hover:text-blue transition-colors duration-[350ms]">
                G. Lallé
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="block w-[calc(100%-var(--margin)*2)] mx-[var(--margin)] mb-[var(--margin)] text-center py-[1.25rem] bg-grey hover:bg-blue text-white body-12 uppercase cursor-pointer border-none transition-colors duration-[350ms]"
      >
        :/ Back to top
      </button>
    </>
  );
}
