// components/StickyWhatsApp.js
"use client";

import { useState, useEffect, useRef } from 'react'; // Added useRef
import { MessageCircle } from 'lucide-react';

export default function StickyWhatsApp() {
  const phoneNumber = "923307038548";
  const whatsappUrl = `https://wa.me/${phoneNumber}`;

  const [startAnimation, setStartAnimation] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // We use refs to keep track of timers, so we can clear them
  // if the component unmounts.
  const shakeTimerRef = useRef(null);
  const hintTimerRef = useRef(null);

  useEffect(() => {
    // This function runs one animation cycle
    const runAnimationCycle = () => {
      // 1. Show the hint and start the shake
      setShowHint(true);
      setStartAnimation(true);

      // 2. After 2.4s (shake duration), reset the shake state
      // so it can be triggered again later.
      shakeTimerRef.current = setTimeout(() => {
        setStartAnimation(false);
      }, 2400); // 2.4 seconds

      // 3. After 5s, hide the hint bubble
      hintTimerRef.current = setTimeout(() => {
        setShowHint(false);
      }, 5000); // 5 seconds
    };

    // Run the cycle immediately when the page loads
    runAnimationCycle();

    // Then, set an interval to run the cycle every 10 seconds
    const interval = setInterval(runAnimationCycle, 10000); // 10 seconds

    // Cleanup function: This runs if you leave the page
    return () => {
      clearInterval(interval);
      clearTimeout(shakeTimerRef.current);
      clearTimeout(hintTimerRef.current);
    };
  }, []); // Empty array means this runs only once on mount

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 group flex items-center"
    >
      {/* The text bubble.
        - `showHint` makes it appear automatically.
        - `group-hover` makes it appear on hover.
      */}
      <span 
        className={`bg-white text-gray-800 text-sm font-medium 
                   px-4 py-2 rounded-l-full shadow-lg
                   transition-all duration-300 ease-in-out 
                   transform origin-right whitespace-nowrap
                   ${showHint 
                     ? 'opacity-100 scale-100 translate-x-0' // Automatic state
                     : 'opacity-0 scale-0 -translate-x-4'}  
                   group-hover:opacity-100 group-hover:scale-100 group-hover:translate-x-0` // Hover state
                  }
      >
        Chat with us
      </span>
      
      {/* The main icon button */}
      <div 
        className={`bg-green-600 text-white p-3 rounded-full 
                   shadow-lg transition-all duration-300 
                   group-hover:bg-green-700 group-hover:scale-110
                   ${startAnimation ? 'animate-shake-custom' : ''}`} 
      >
        <MessageCircle size={28} strokeWidth={2.5} />
      </div>
    </a>
  );
}