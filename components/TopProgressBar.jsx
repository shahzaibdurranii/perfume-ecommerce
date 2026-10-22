"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/**
 * TopProgressBar — Instant luxury gold navigation progress indicator
 * Uses direct DOM manipulation to avoid React re-renders during navigation.
 */
export default function TopProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const barRef = useRef(null);
  const timerRef = useRef(null);
  const currentProgressRef = useRef(0);

  function start() {
    if (!barRef.current) return;
    if (timerRef.current) clearInterval(timerRef.current);

    currentProgressRef.current = 25;
    barRef.current.style.opacity = "1";
    barRef.current.style.width = "25%";
    barRef.current.style.transition = "width 0.3s ease-out, opacity 0.2s ease-out";

    timerRef.current = setInterval(() => {
      if (currentProgressRef.current >= 85) {
        clearInterval(timerRef.current);
        return;
      }
      currentProgressRef.current += Math.floor(Math.random() * 12) + 5;
      if (barRef.current) {
        barRef.current.style.width = `${currentProgressRef.current}%`;
      }
    }, 180);
  }

  function complete() {
    if (!barRef.current) return;
    if (timerRef.current) clearInterval(timerRef.current);

    barRef.current.style.width = "100%";
    barRef.current.style.transition = "width 0.18s ease-out, opacity 0.3s ease-out";

    setTimeout(() => {
      if (barRef.current) {
        barRef.current.style.opacity = "0";
      }
      setTimeout(() => {
        if (barRef.current) {
          barRef.current.style.width = "0%";
          currentProgressRef.current = 0;
        }
      }, 300);
    }, 200);
  }

  // Complete progress bar whenever route change completes
  useEffect(() => {
    complete();
  }, [pathname, searchParams]);

  // Listen to clicks on navigation links
  useEffect(() => {
    function handleClick(e) {
      const anchor = e.target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      if (
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        e.button !== 0 ||
        href.startsWith("http://") ||
        href.startsWith("https://") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("#") ||
        href === pathname
      ) {
        return;
      }

      start();
    }

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [pathname]);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[99999] h-[3px] pointer-events-none"
    >
      <div
        ref={barRef}
        className="h-full bg-gradient-to-r from-[#996515] via-[#D4AF37] to-[#F3E5AB]"
        style={{
          width: "0%",
          opacity: 0,
          boxShadow: "0 0 12px rgba(212, 175, 55, 0.7), 0 0 4px rgba(184, 134, 11, 0.9)",
        }}
      />
    </div>
  );
}
