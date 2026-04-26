"use client";
import { useState } from "react";
import Logo from "./Logo";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-[var(--margin)] left-0 w-full px-[var(--margin)] z-[101] xl:mix-blend-difference">
        <div className="flex justify-between items-start w-full gap-[var(--gutter)]">
          {/* Logo */}
          <a href="#" className="flex w-[110px] md:w-[130px] shrink-0">
            <Logo className="text-white" />
          </a>

          {/* Desktop Nav — works / about */}
          <nav className="hidden xl:flex flex-col gap-y-[4px] text-[11px] leading-[1.2] text-white">
            <a href="#works" className="link-highlight transition-colors duration-300 hover:text-blue">
              Works
            </a>
            <a href="#about" className="link-highlight transition-colors duration-300 hover:text-blue">
              About
            </a>
          </nav>

          {/* Instagram / email */}
          <div className="hidden xl:flex flex-col gap-y-[4px] text-[11px] leading-[1.2] text-white">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="link-highlight transition-colors duration-300 hover:text-blue"
            >
              Instagram
            </a>
            <a
              href="mailto:info@artefakt.mov"
              className="link-highlight transition-colors duration-300 hover:text-blue"
            >
              info@artefakt.mov
            </a>
          </div>

          {/* Production studio label */}
          <div className="hidden xl:flex flex-col gap-y-[4px] text-[11px] leading-[1.2] text-white text-right">
            <span>Production Studio</span>
            <span>Frankfurt, Germany</span>
          </div>

          {/* Mobile hamburger */}
          <div className="xl:hidden">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex gap-x-[8px] px-[12px] pt-[8px] pb-[7px] body-12 bg-white/[0.16] backdrop-blur-[20px] cursor-pointer text-white uppercase border-none rounded-sm transition-all duration-300 hover:bg-white/25"
            >
              <span>:/</span>
              <span>{menuOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-black z-[100] transition-all duration-500 ${
          menuOpen
            ? "opacity-100 visible backdrop-blur-sm"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-start gap-y-[16px] absolute left-0 top-1/2 w-full px-[var(--margin)] -translate-y-1/2">
          <a
            href="#works"
            onClick={() => setMenuOpen(false)}
            className="heading-xl text-[3rem] sm:text-[4rem] text-white hover:text-blue transition-all duration-300"
          >
            Works
          </a>
          <a
            href="#about"
            onClick={() => setMenuOpen(false)}
            className="heading-xl text-[3rem] sm:text-[4rem] text-white hover:text-blue transition-all duration-300"
          >
            About
          </a>
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="heading-xl text-[3rem] sm:text-[4rem] text-white hover:text-blue transition-all duration-300"
          >
            Contact
          </a>
        </div>
        <div className="absolute bottom-[var(--margin)] left-0 w-full flex justify-between px-[var(--margin)]">
          <a href="mailto:info@artefakt.mov" className="text-white body-12">
            info@artefakt.mov
          </a>
          <span className="text-white/50 body-12">Frankfurt, Germany</span>
        </div>
      </div>
    </>
  );
}
