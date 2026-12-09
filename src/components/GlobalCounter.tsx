/* Global install counter — ticks up in real time */
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import { getGlobalCount } from "../utils/counter";

export function GlobalCounter() {
  const [count, setCount] = useState(getGlobalCount);

  /* Tick up every 4 seconds */
  useEffect(() => {
    function tick() {
      setCount(getGlobalCount());
    }

    const interval = setInterval(tick, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="text-center mb-6"
    >
      <div className="inline-flex items-center gap-2 border border-terminal/30 bg-terminal/[0.02] px-4 py-2">
        <Globe className="w-3 h-3 text-terminal/80" aria-hidden="true" />
        <span className="text-[0.65rem] text-terminal/75 tracking-wider">
          <motion.span
            key={count}
            initial={{ opacity: 0.5, y: -3 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-terminal font-bold inline-block"
          >
            {count.toLocaleString()}
          </motion.span>
          {" "}life packages installed worldwide
        </span>
      </div>
    </motion.div>
  );
}
