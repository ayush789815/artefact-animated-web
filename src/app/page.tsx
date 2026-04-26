"use client";
import { useState, useCallback } from "react";
import Scanline from "@/components/Scanline";
import Loader from "@/components/Loader";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Works from "@/components/Works";
import Identity from "@/components/Identity";
import TextReveal from "@/components/TextReveal";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="isolate">
      {/* Scanline Overlay */}
      <Scanline />

      {/* Loader */}
      <Loader onComplete={handleLoadComplete} />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main>
        <Hero />
        <Works />
        <Identity />
        <TextReveal />
        <Services />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
