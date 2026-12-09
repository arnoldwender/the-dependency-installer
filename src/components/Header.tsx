import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { glitchText } from "../utils/glitch";
import { shouldReduceMotion } from "../utils/motionGuards";

const BASE_TITLE = "NPM INSTALL LIFE";

export function Header() {
  const [title, setTitle] = useState(BASE_TITLE);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (shouldReduceMotion()) return;
    const iv = setInterval(() => {
      setTitle(glitchText(BASE_TITLE, 0.12));
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setTitle(BASE_TITLE), 120);
    }, 3500);
    return () => {
      clearInterval(iv);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center mb-8 border-b border-terminal/35 pb-6"
    >
      <div className="text-[0.65rem] tracking-[6px] text-terminal/75 mb-2">
        ARNOLD WENDER EXISTENTIAL PACKAGE MANAGER
      </div>

      <h1 className="flex items-center justify-center gap-3 text-terminal font-normal m-0 mb-1 tracking-[4px] title-glow text-2xl sm:text-3xl md:text-4xl">
        <Terminal className="w-6 h-6 sm:w-8 sm:h-8" aria-hidden="true" />
        {title}
      </h1>

      <div className="text-[0.7rem] text-terminal/85 tracking-[2px]">
        v6.6.6 -- INSTALL ANYTHING. REGRET EVERYTHING.
      </div>

      <div className="mt-3 flex justify-center gap-6 text-[0.65rem] text-terminal/75 flex-wrap">
        <span>NODE v&#x221E;</span>
        <span>NPM v6.6.6</span>
        <span>9,847 PACKAGES</span>
        <span>418 VULNS</span>
      </div>
    </motion.header>
  );
}
