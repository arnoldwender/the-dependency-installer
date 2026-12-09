import { motion } from "framer-motion";
import { TerminalSquare } from "lucide-react";

export function CliModeToggle({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="flex items-center gap-1.5 border border-terminal/40 px-3 py-1.5
                 text-[0.62rem] tracking-[2px] text-terminal/80
                 hover:border-terminal/70 hover:text-terminal hover:bg-terminal/[0.05]
                 transition-all cursor-pointer"
    >
      <TerminalSquare className="w-3 h-3" aria-hidden="true" />
      CLI MODE
    </motion.button>
  );
}
