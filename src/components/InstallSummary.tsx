import { useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw, Package, AlertTriangle, HardDrive, Clock } from "lucide-react";

interface InstallSummaryProps {
  totalPackages: number;
  totalVulns: number;
  onReset: () => void;
}

/* Generate a random disk space value outside the render path */
function randomDiskSpace(): number {
  return Math.floor(Math.random() * 900 + 100);
}

export function InstallSummary({ totalPackages, totalVulns, onReset }: InstallSummaryProps) {
  /* Lazy initializer ensures value is computed once on mount */
  const [diskSpace] = useState(randomDiskSpace);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <div className="border border-red-400/40 bg-red-500/[0.03] p-5 mb-6">
        <div className="text-[0.65rem] tracking-[4px] text-red-400 mb-4">
          INSTALLATION SUMMARY
        </div>

        <div className="grid grid-cols-2 gap-3 text-[0.72rem]">
          <motion.div
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-2 text-terminal/85"
          >
            <Package className="w-3.5 h-3.5" aria-hidden="true" />
            added {totalPackages.toLocaleString()} packages
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="flex items-center gap-2 text-amber-400"
          >
            <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
            {totalVulns} vulnerabilities
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="flex items-center gap-2 text-terminal/75"
          >
            <HardDrive className="w-3.5 h-3.5" aria-hidden="true" />
            {diskSpace}MB disk space
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -5 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-2 text-red-400"
          >
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            47 years to audit
          </motion.div>
        </div>

        <div className="mt-4 text-[0.68rem] text-amber-400 border-t border-amber-400/25 pt-3">
          Run <span className="text-amber-300 font-bold">npm audit fix</span> to fix 0 of{" "}
          {totalVulns} vulnerabilities.
          <br />
          Run <span className="text-amber-300 font-bold">npm audit fix --force</span> to introduce{" "}
          {totalVulns * 3} new ones.
        </div>
      </div>

      <motion.button
        type="button"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onReset}
        className="w-full bg-transparent border border-terminal/45 text-terminal/85
                   font-mono text-[0.68rem] py-3 tracking-[2px] transition-all duration-200
                   hover:border-terminal hover:text-terminal hover:bg-terminal/[0.05]
                   focus:outline-none focus:ring-1 focus:ring-terminal/50 cursor-pointer
                   flex items-center justify-center gap-2"
      >
        <RefreshCw className="w-3 h-3" aria-hidden="true" />
        INSTALL MORE PROBLEMS
      </motion.button>
    </motion.div>
  );
}
