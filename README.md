# Artefakt.mov Clone

A pixel-perfect clone of [artefakt.mov](https://artefakt.mov) built with **Next.js 14** and **Tailwind CSS**.

## Features

- ✅ ASCII art canvas animation (real-time procedural rendering)
- ✅ Text shuffle/scramble animation on scroll reveal
- ✅ Scanline dot-matrix CRT overlay effect
- ✅ Loading screen with percentage counter
- ✅ Sticky scroll-based works/portfolio cards
- ✅ Scroll-triggered fade-in animations
- ✅ Responsive design (mobile + desktop)
- ✅ Mobile menu overlay
- ✅ Mix-blend-mode header

## Getting Started

\`\`\`bash
# Install dependencies
npm install

# Run development server
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS 3**
- **Canvas API** (ASCII art rendering)
- **Intersection Observer** (scroll animations)

## Project Structure

\`\`\`
src/
├── app/
│   ├── globals.css      # Global styles, scanline, Tailwind
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Home page (assembles all sections)
├── components/
│   ├── ASCIICanvas.tsx  # Real-time ASCII art renderer
│   ├── FadeIn.tsx       # Scroll-triggered fade animation
│   ├── Footer.tsx       # Footer with contact info
│   ├── Header.tsx       # Fixed header with menu
│   ├── Hero.tsx         # Hero section with ASCII background
│   ├── Identity.tsx     # "Our identity" section
│   ├── Loader.tsx       # Loading screen overlay
│   ├── Logo.tsx         # SVG logo component
│   ├── Scanline.tsx     # CRT scanline overlay
│   ├── Services.tsx     # Services accordion section
│   ├── ShuffleText.tsx  # Text scramble animation component
│   ├── Suptitle.tsx     # Section header component
│   ├── TextReveal.tsx   # Large text reveal section
│   └── Works.tsx        # Works/portfolio sticky cards
└── hooks/
    └── useShuffleText.ts # Shuffle text hook
\`\`\`
