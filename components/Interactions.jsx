"use client";
import { useEffect } from "react";

// Scroll effects: sticky header style, mountain parallax and fade-in cards.
export default function Interactions() {
  useEffect(() => {
    const header = document.querySelector("header");
    const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cleanup = () => window.removeEventListener("scroll", onScroll);
    if (reduce) return cleanup;

    const layers = document.querySelectorAll(".scene .l:not(.sun)");
    const sun = document.querySelector(".scene .sun");
    let ticking = false;
    const parallax = () => {
      const y = Math.min(window.scrollY, 900);
      layers.forEach((el) => (el.style.transform = `translateY(${y * parseFloat(el.dataset.s)}px)`));
      if (sun) sun.style.translate = `0 ${y * 0.1}px`;
      ticking = false;
    };
    const onParallax = () => { if (!ticking) { requestAnimationFrame(parallax); ticking = true; } };
    window.addEventListener("scroll", onParallax, { passive: true });

    let io;
    if ("IntersectionObserver" in window) {
      document.documentElement.classList.add("js");
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll(".proj,.job,.ecard,.sk>div,.cbox").forEach((el, i) => {
        el.classList.add("rv");
        el.style.transitionDelay = (i % 3) * 80 + "ms";
        io.observe(el);
      });
    }

    return () => {
      cleanup();
      window.removeEventListener("scroll", onParallax);
      if (io) io.disconnect();
    };
  }, []);
  return null;
}
