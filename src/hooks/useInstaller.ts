import { useState, useRef, useCallback, useEffect } from "react";
import {
  LIFE_PACKAGES,
  EASTER_EGGS,
  INSTALL_FAILURES,
  VULNERABILITY_SCAN,
  type LifePackage,
  type VulnEntry,
} from "../data/packages";
import { INSTALL_MESSAGES, ERROR_MESSAGES } from "../data/messages";
import { playTypeSound, playSuccessChime, playErrorBuzz } from "../utils/sounds";
import { fireTerminalConfetti } from "../utils/confetti";
import { incrementLocalCount } from "../utils/counter";

export type Phase = "idle" | "installing" | "done";

export interface InstallFinishSummary {
  installedCount: number;
  totalVulns: number;
  triggeredEasterEgg: boolean;
  rawInput: string;
}

export function useInstaller(onFinish?: (summary: InstallFinishSummary) => void) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [logs, setLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);
  const [installed, setInstalled] = useState<LifePackage[]>([]);
  const [totalPackages, setTotalPackages] = useState(0);
  const [totalVulns, setTotalVulns] = useState(0);
  const [vulnScan, setVulnScan] = useState<VulnEntry[]>([]);
  const [failedPackages, setFailedPackages] = useState<LifePackage[]>([]);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [triggeredEasterEgg, setTriggeredEasterEgg] = useState(false);
  const intervalsRef = useRef<number[]>([]);
  const timeoutsRef = useRef<number[]>([]);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  const cleanup = useCallback(() => {
    intervalsRef.current.forEach(clearInterval);
    timeoutsRef.current.forEach(clearTimeout);
    intervalsRef.current = [];
    timeoutsRef.current = [];
  }, []);

  useEffect(() => cleanup, [cleanup]);

  const addLog = useCallback((msg: string) => {
    setLogs((prev) => [...prev, msg]);
  }, []);

  const finishInstall = useCallback(
    (pkgs: LifePackage[], rawInput: string, hadEgg: boolean) => {
      let pi = 0;
      const failed: LifePackage[] = [];
      let succeededCount = 0;
      let vulnAccumulator = 0;

      const pkgInterval = window.setInterval(() => {
        if (pi < pkgs.length) {
          const current = pkgs[pi];

          const failure =
            Math.random() < 0.2
              ? INSTALL_FAILURES[Math.floor(Math.random() * INSTALL_FAILURES.length)]
              : null;

          if (failure) {
            const failedPkg: LifePackage = {
              ...current,
              failed: true,
              failReason: failure.error,
            };
            failed.push(failedPkg);
            setFailedPackages((prev) => [...prev, failedPkg]);
            addLog(`npm ERR! ${current.name}: ${failure.error}`);
            if (soundEnabled) playErrorBuzz();
          } else {
            succeededCount += 1;
            vulnAccumulator += current.vulnerabilities;
            setInstalled((prev) => [...prev, current]);
            setTotalPackages((t) => t + current.deps);
            setTotalVulns((t) => t + current.vulnerabilities);
            if (soundEnabled) playTypeSound();
          }

          pi++;
        } else {
          clearInterval(pkgInterval);

          const vulnCount = 4 + Math.floor(Math.random() * 6);
          const vulns = shuffleArray(VULNERABILITY_SCAN).slice(0, vulnCount);
          setVulnScan(vulns);

          incrementLocalCount(pkgs.length - failed.length);

          if (soundEnabled) playSuccessChime();
          fireTerminalConfetti();

          setPhase("done");
          onFinishRef.current?.({
            installedCount: succeededCount,
            totalVulns: vulnAccumulator,
            triggeredEasterEgg: hadEgg,
            rawInput,
          });
        }
      }, 250);
      intervalsRef.current.push(pkgInterval);
    },
    [addLog, soundEnabled]
  );

  const install = useCallback(
    (input: string) => {
      if (!input.trim() || phase === "installing") return;

      cleanup();
      setPhase("installing");
      setLogs([]);
      setProgress(0);
      setInstalled([]);
      setFailedPackages([]);
      setTotalPackages(0);
      setTotalVulns(0);
      setVulnScan([]);
      setTriggeredEasterEgg(false);

      const slug = input.toLowerCase().replace(/\s/g, "-");
      const easterEgg = EASTER_EGGS.find((e) => slug.includes(e.trigger));

      if (easterEgg) {
        setTriggeredEasterEgg(true);
        let i = 0;
        const eggInterval = window.setInterval(() => {
          if (i < easterEgg.messages.length) {
            setLogs((prev) => [...prev, easterEgg.messages[i]]);
            setProgress(Math.round(((i + 1) / easterEgg.messages.length) * 100));
            if (soundEnabled) playTypeSound();
            i++;
          } else {
            clearInterval(eggInterval);

            if (easterEgg.type === "long-fail") {
              if (soundEnabled) playErrorBuzz();
              setPhase("done");
              setVulnScan(shuffleArray(VULNERABILITY_SCAN).slice(0, 3));
              onFinishRef.current?.({
                installedCount: 0,
                totalVulns: 0,
                triggeredEasterEgg: true,
                rawInput: input,
              });
              return;
            }

            const shuffled = [...LIFE_PACKAGES].sort(() => 0.5 - Math.random()).slice(0, 6);
            const feelingsPkg = LIFE_PACKAGES.find((p) => p.name === "feelings") || LIFE_PACKAGES[0];
            const pkgs = [feelingsPkg, ...shuffled.filter((p) => p.name !== feelingsPkg.name)].slice(0, 7);

            finishInstall(pkgs, input, true);
          }
        }, 350);
        intervalsRef.current.push(eggInterval);
        return;
      }

      const pkg =
        LIFE_PACKAGES.find((p) => p.name.includes(slug)) ||
        LIFE_PACKAGES[Math.floor(Math.random() * LIFE_PACKAGES.length)];

      const allMessages = [
        `> npm install ${slug}`,
        ...INSTALL_MESSAGES,
        ...ERROR_MESSAGES.slice(0, 2),
      ];

      let i = 0;
      const logInterval = window.setInterval(() => {
        if (i < allMessages.length) {
          setLogs((prev) => [...prev, allMessages[i]]);
          setProgress(Math.round(((i + 1) / allMessages.length) * 100));
          if (soundEnabled) playTypeSound();
          i++;
        } else {
          clearInterval(logInterval);

          const shuffled = [...LIFE_PACKAGES].sort(() => 0.5 - Math.random()).slice(0, 8);
          const pkgs = [pkg, ...shuffled.filter((p) => p.name !== pkg.name)].slice(0, 7);

          finishInstall(pkgs, input, false);
        }
      }, 250);
      intervalsRef.current.push(logInterval);
    },
    [phase, cleanup, finishInstall, soundEnabled]
  );

  const reset = useCallback(() => {
    cleanup();
    setPhase("idle");
    setLogs([]);
    setInstalled([]);
    setFailedPackages([]);
    setProgress(0);
    setTotalPackages(0);
    setTotalVulns(0);
    setVulnScan([]);
    setTriggeredEasterEgg(false);
  }, [cleanup]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  return {
    phase,
    logs,
    progress,
    installed,
    failedPackages,
    totalPackages,
    totalVulns,
    vulnScan,
    soundEnabled,
    triggeredEasterEgg,
    install,
    reset,
    toggleSound,
  };
}

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
