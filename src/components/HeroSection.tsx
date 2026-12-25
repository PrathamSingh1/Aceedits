"use client";

import { useRef, useState } from "react";
import PortfolioSections from "./PortfolioSections";
import BrandMark from "./BrandMark";
import ContactBento from "./ContactBento";
import Reel from "./Reel";
import useSmoothScroll from "./useSmoothScroll";

const email = "prathamjii36@gmail.com";
const lead = "Edits worth ";
const highlight = "watching twice.";

function revealLetters(text: string, offset = 0) {
  return Array.from(text, (letter, index) =>
    letter === " " ? letter : (
      <span key={index} className="hero-letter" style={{ animationDelay: `${(offset + index) * 50}ms` }}>
        {letter}
      </span>
    )
  );
}

function Brand() {
  return (
    <a className="brand" href="#top">
      <BrandMark />
      Ace Edits
    </a>
  );
}

function Footer({ year }: { year: string }) {
  return (
    <footer className="site-footer bg-white px-8 pt-10 text-sm text-neutral-500 sm:pt-20">
      <div className="mx-auto flex max-w-7xl flex-col items-center md:px-8">
        <Brand />
        <ul className="mt-4 flex flex-wrap justify-center gap-x-4 text-center text-neutral-600">
          <li><a href="#reel">Showreel</a></li>
          <li><a href="#work">Top edits</a></li>
          <li><a href="#process">Process</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#faq">FAQ</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="footer-divider" aria-hidden="true" />
        <div className="flex w-full flex-wrap items-center justify-between gap-4">
          <p>© {year} Ace Edits</p>
          <div className="flex gap-4">
            <a href={`mailto:${email}`} aria-label="Email Ace Edits" title={email}>
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
            <a href="#top" aria-label="Back to top" title="Back to top">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20V4m-7 7 7-7 7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-timeline" aria-hidden="true">
        <div className="timeline-soft" />
        <p className="bg-linear-to-b from-white from-15% to-neutral-400 to-90% bg-clip-text text-center text-5xl font-bold text-transparent md:text-9xl lg:text-[12rem] xl:text-[13rem]">
          Ace Edits
        </p>
      </div>
    </footer>
  );
}

function Arrow() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 12.5 12 4M4 4h8v8" />
    </svg>
  );
}

function ThemeSwitch() {
  function toggle() {
    const root = document.documentElement;
    const theme = root.dataset.theme === "dither" ? "dark" : "dither";
    root.dataset.theme = theme;
    try {
      localStorage.setItem("ace-theme", theme);
    } catch {
      // The control still works when the browser blocks local storage.
    }
  }
  return (
    <button className="theme-switch" onClick={toggle} title="Switch theme">
      <span className="theme-disc" aria-hidden="true" />
      <span className="sr-only theme-dither">Switch to blue dither theme</span>
      <span className="sr-only theme-dark">Switch to dark mode</span>
    </button>
  );
}

export default function HeroSection({ copyrightYear }: { copyrightYear: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { followAnchor, scrollToReel } = useSmoothScroll();

  function watch() {
    scrollToReel();
    video.current?.play().catch(() => video.current?.focus());
  }

  return (
    <div className="portfolio" id="top" onClick={followAnchor}>
      <header onKeyDown={event => {
        if (event.key === "Escape") setMenuOpen(false);
      }} onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
      }} onClick={event => {
        if ((event.target as Element).closest("a")) setMenuOpen(false);
      }}>
        <Brand />
        <button className="nav-toggle" aria-expanded={menuOpen} aria-label={menuOpen ? "Close menu" : "Menu"} aria-controls="links" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav aria-label="Main" id="links" className={menuOpen ? "expanded" : ""}>
          <a href="#reel">Showreel</a>
          <a href="#work">Top edits</a>
          <a href="#process">Process</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </nav>
        <ThemeSwitch />
        <a className="contact" href="#contact">Let’s talk <Arrow /></a>
      </header>

      <div className="hero-stage">
        <section className="intro font-inter">
          <a className="eyebrow" href="#work">
            <span>Video editor with good taste</span>
            <span aria-hidden="true" className="h-3.5 w-px bg-white/20" />
            <span className="inline-flex items-center gap-0.5 font-medium text-white">
              View work
              <svg aria-hidden="true" viewBox="0 0 24 24" width="14" height="14" fill="none">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 18a30.6 30.6 0 0 0 5.817-5.49.8.8 0 0 0 0-1.02A30.6 30.6 0 0 0 9 6" />
              </svg>
            </span>
          </a>
          <h1 aria-label={lead + highlight} className="max-w-5xl text-[clamp(1.5rem,2.5vw,2.25rem)] mt-8 leading-tight tracking-tight text-balance mx-auto">
            <span className="text-foreground" aria-hidden="true">
              {revealLetters(lead)}
              <span className="cut-highlight">{revealLetters(highlight, lead.length)}<i /></span>
            </span>
          </h1>
          <p className="mt-3 text-balance text-sm sm:text-base tracking-tight text-muted-foreground animate-hero-lead">
            I edit brand films and ads, from the first cut to the final mix.
          </p>
          <div className="actions animate-hero-cta">
            <button onClick={watch}>
              <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M4 3q0-2 2-1l12 7q2 1 0 2L6 18q-2 1-2-1Z" /></svg>
              Watch showreel
              <span className="reel-length" aria-label="18 seconds">0:18</span>
            </button>
            <a href="#contact">Start a project <Arrow /></a>
          </div>
        </section>
        <Reel video={video} scrollToReel={scrollToReel} />
      </div>

      <PortfolioSections />
      <ContactBento email={email} />
      <Footer year={copyrightYear} />
    </div>
  );
}
