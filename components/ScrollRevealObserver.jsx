"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * Luxury Scroll-Reveal & Progressive Entrance Engine
 *
 * 1. SEO & Core Web Vitals First:
 *    - Search bots (Googlebot, Bingbot, Lighthouse) and prefers-reduced-motion users
 *      never get animations-ready class, remaining 100% visible static HTML.
 *    - Above-the-fold content is marked revealed immediately on mount without flicker.
 *
 * 2. True Silky Scroll-Reveal Mechanics:
 *    - Uses IntersectionObserver with negative rootMargin (-30px) and gentle threshold (0.08).
 *    - Animations only trigger when elements actually scroll 30px into the visible screen.
 *    - Never reveals below-the-fold elements prematurely via off-screen timers.
 *
 * 3. Next.js App Router Resilient:
 *    - Live MutationObserver catches dynamically mounted or streamed RSC components
 *      during client-side page transitions.
 */
export default function ScrollRevealObserver() {
  const pathname = usePathname();
  const observerRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Detect search engine bots, crawlers, and Lighthouse audits
    const userAgent = navigator.userAgent || "";
    const isBot =
      /bot|googlebot|crawler|spider|robot|crawling|lighthouse|headlesschrome/i.test(userAgent);

    // Detect user accessibility reduced-motion preference
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // If bot or user prefers reduced motion, leave page 100% static & visible
    if (isBot || prefersReducedMotion || !("IntersectionObserver" in window)) {
      document.documentElement.classList.remove("animations-ready");
      document
        .querySelectorAll(".scroll-reveal, .scroll-reveal-group")
        .forEach((el) => el.classList.add("revealed"));
      return;
    }

    // Enable luxury animations for interactive human browser session
    document.documentElement.classList.add("animations-ready");

    // Clean up previous observer instance if any
    if (observerRef.current) {
      observerRef.current.disconnect();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        // Trigger reveal when element enters 30px into the visible viewport
        rootMargin: "0px 0px -30px 0px",
      }
    );
    observerRef.current = observer;

    function processElements() {
      const targets = document.querySelectorAll(
        ".scroll-reveal:not(.revealed), .scroll-reveal-group:not(.revealed)"
      );

      if (targets.length === 0) return;

      const viewportHeight = window.innerHeight || document.documentElement.clientHeight || 800;

      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        // If element is already in the viewport on initial render or client-side route change,
        // mark it revealed immediately so the user never sees blank space above the fold.
        if (rect.top <= viewportHeight - 30 && rect.bottom >= 0) {
          el.classList.add("revealed");
          observer.unobserve(el);
        } else if (rect.bottom < 0) {
          // Above the viewport (user already scrolled past it)
          el.classList.add("revealed");
          observer.unobserve(el);
        } else {
          // Below the fold: observe it so it triggers smoothly upon user scrolling
          observer.observe(el);
        }
      });
    }

    // 1. Initial process for above-the-fold elements
    processElements();

    // 2. Micro-ticks for React hydration and asynchronous RSC payload streaming
    const timer1 = setTimeout(processElements, 60);
    const timer2 = setTimeout(processElements, 250);

    // 3. Live MutationObserver: Automatically registers newly mounted DOM nodes
    let mutationObserver = null;
    let mutTicking = false;
    if (typeof MutationObserver !== "undefined") {
      mutationObserver = new MutationObserver(() => {
        if (!mutTicking) {
          window.requestAnimationFrame(() => {
            processElements();
            mutTicking = false;
          });
          mutTicking = true;
        }
      });
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }

    // 4. Passive scroll & resize listener to ensure fast scrolling never misses an entrance
    let scrollTicking = false;
    const handleScrollOrResize = () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(() => {
          processElements();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    };
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      if (mutationObserver) {
        mutationObserver.disconnect();
      }
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
