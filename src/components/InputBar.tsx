import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { SUGGESTIONS } from "../data/packages";
import type { Phase } from "../hooks/useInstaller";

interface InputBarProps {
  input: string;
  setInput: (value: string) => void;
  onInstall: () => void;
  phase: Phase;
}

export function InputBar({ input, setInput, onInstall, phase }: InputBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 5 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="mb-6"
    >
      <label
        htmlFor="pkg-install-input"
        className="block text-[0.65rem] tracking-[3px] text-terminal/85 mb-2"
      >
        WHAT DO YOU WANT TO INSTALL?
      </label>

      <div className="flex gap-2 flex-wrap mb-3">
        {SUGGESTIONS.map((s, i) => (
          <motion.button
            type="button"
            key={s}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 + i * 0.04 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setInput(s)}
            className="text-[0.65rem] border border-terminal/40 px-2.5 py-1 text-terminal/80 bg-transparent font-mono
                       transition-all duration-150 hover:bg-terminal/10 hover:text-terminal hover:border-terminal/70
                       focus:outline-none focus:ring-1 focus:ring-terminal/50 cursor-pointer"
          >
            {s}
          </motion.button>
        ))}
      </div>

      <div className="flex gap-2">
        <div className="flex-1 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-terminal/75">
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </span>
          <input
            id="pkg-install-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onInstall()}
            placeholder="npm install happiness"
            className="w-full bg-[#050a05] border border-terminal/45 text-terminal font-mono text-sm
                       py-3 px-3 pl-9 outline-none caret-terminal placeholder:text-terminal/65
                       focus:border-terminal transition-colors duration-200"
          />
        </div>
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onInstall}
          disabled={phase === "installing"}
          className="bg-transparent border border-terminal text-terminal font-mono text-[0.8rem]
                     px-5 tracking-[2px] transition-all duration-200 cursor-pointer
                     hover:bg-terminal hover:text-black
                     disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-terminal
                     focus:outline-none focus:ring-1 focus:ring-terminal/60"
        >
          {phase === "installing" ? "INSTALLING..." : "INSTALL"}
        </motion.button>
      </div>
    </motion.div>
  );
}
