import { useState, useCallback, useRef, lazy, Suspense } from "react";
import { Header } from "./components/Header";
import { CliModeToggle } from "./components/CliModeToggle";
import { InputBar } from "./components/InputBar";
import { TerminalLog } from "./components/TerminalLog";
import { PackageList } from "./components/PackageList";
import { InstallSummary } from "./components/InstallSummary";
import { IdleState } from "./components/IdleState";
import { Footer } from "./components/Footer";
import { VulnerabilityScan } from "./components/VulnerabilityScan";
import { DependencyTree } from "./components/DependencyTree";
import { LifePackageJson } from "./components/LifePackageJson";
import { NpxCommands } from "./components/NpxCommands";
import { GlobalCounter } from "./components/GlobalCounter";
import { ShareCard } from "./components/ShareCard";
import { SoundToggle } from "./components/SoundToggle";
import { AchievementToast } from "./components/AchievementToast";
import { AchievementList } from "./components/AchievementList";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { useInstaller, type InstallFinishSummary } from "./hooks/useInstaller";
import { useAchievements } from "./hooks/useAchievements";

const CliMode = lazy(() =>
  import("./components/CliMode").then((m) => ({ default: m.CliMode }))
);
const NodeModulesTreemap = lazy(() =>
  import("./components/NodeModulesTreemap").then((m) => ({ default: m.NodeModulesTreemap }))
);
const LockfileConflict = lazy(() =>
  import("./components/LockfileConflict").then((m) => ({ default: m.LockfileConflict }))
);
const NpmAuditOutput = lazy(() =>
  import("./components/NpmAuditOutput").then((m) => ({ default: m.NpmAuditOutput }))
);
const ChangelogProTier = lazy(() =>
  import("./components/ChangelogProTier").then((m) => ({ default: m.ChangelogProTier }))
);

function SectionFallback() {
  return (
    <div className="mb-6 text-[0.65rem] text-terminal/75 font-mono" role="status">
      Loading module...
    </div>
  );
}

export default function App() {
  const [input, setInput] = useState("");
  const [cliMode, setCliMode] = useState(false);

  const { unlocked, pending, unlock, dismissPending, allAchievements } = useAchievements();

  const lifetimeInstallsRef = useRef(0);
  const lifetimeVulnsRef = useRef(0);

  const handleInstallFinish = useCallback(
    ({ installedCount, totalVulns: runVulns, triggeredEasterEgg: hadEgg, rawInput }: InstallFinishSummary) => {
      lifetimeInstallsRef.current += installedCount;
      lifetimeVulnsRef.current += runVulns;
      const newTotal = lifetimeInstallsRef.current;
      const newVulns = lifetimeVulnsRef.current;

      if (installedCount > 0) {
        unlock("first-install");
      }
      if (newTotal >= 5) {
        unlock("five-installs");
      }
      if (newTotal >= 10) {
        unlock("dependency-hell");
      }
      if (newVulns >= 100) {
        unlock("vulnerability-survivor");
      }
      if (newTotal >= 20) {
        unlock("collector");
      }
      if (hadEgg) {
        unlock("easter-egg-hunter");
      }
      if (rawInput.toLowerCase().includes("feelings")) {
        unlock("feelings-installed");
      }
    },
    [unlock]
  );

  const {
    phase,
    logs,
    progress,
    installed,
    failedPackages,
    totalPackages,
    totalVulns,
    vulnScan,
    soundEnabled,
    install,
    reset,
    toggleSound,
  } = useInstaller(handleInstallFinish);

  function handleInstall() {
    install(input);
  }

  function handleReset() {
    reset();
    setInput("");
  }

  const handleTreeView = useCallback(() => {
    unlock("tree-viewer");
  }, [unlock]);

  const handleNpxRun = useCallback(() => {
    unlock("npx-runner");
  }, [unlock]);

  const handleShareGenerate = useCallback(() => {
    unlock("share-card");
  }, [unlock]);

  const handleJsonEdit = useCallback(() => {
    unlock("json-editor");
  }, [unlock]);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-black text-terminal font-mono overflow-x-clip relative">
        <div className="scanlines" aria-hidden="true" />
        <div className="vignette" aria-hidden="true" />
        <div className="scanline-moving" aria-hidden="true" />

        <SoundToggle enabled={soundEnabled} onToggle={toggleSound} />

        <AchievementToast
          achievement={pending.length > 0 ? pending[0] : null}
          onDismiss={dismissPending}
        />

        {cliMode && (
          <Suspense fallback={null}>
            <CliMode isOpen={cliMode} onClose={() => setCliMode(false)} soundEnabled={soundEnabled} />
          </Suspense>
        )}

        <div className="max-w-[800px] mx-auto px-4 sm:px-6 py-8 relative z-10">
          <Header />

          <main id="main-content">
            <div className="flex justify-center mb-4">
              <CliModeToggle onClick={() => setCliMode(true)} />
            </div>

            <GlobalCounter />

            <InputBar
              input={input}
              setInput={setInput}
              onInstall={handleInstall}
              phase={phase}
            />

            <TerminalLog logs={logs} progress={progress} phase={phase} />

            <PackageList installed={installed} failed={failedPackages} />

            {phase === "done" && (
              <>
                <VulnerabilityScan vulns={vulnScan} totalVulns={totalVulns} />

                <DependencyTree packageName={input} onView={handleTreeView} />

                <Suspense fallback={<SectionFallback />}>
                  <NodeModulesTreemap />
                </Suspense>

                <Suspense fallback={<SectionFallback />}>
                  <NpmAuditOutput />
                </Suspense>

                <Suspense fallback={<SectionFallback />}>
                  <LockfileConflict />
                </Suspense>

                <InstallSummary
                  totalPackages={totalPackages}
                  totalVulns={totalVulns}
                  onReset={handleReset}
                />

                <ShareCard
                  installed={installed}
                  totalVulns={totalVulns}
                  totalPackages={totalPackages}
                  onGenerate={handleShareGenerate}
                />
              </>
            )}

            {phase === "idle" && (
              <>
                <IdleState />

                <NpxCommands onRun={handleNpxRun} soundEnabled={soundEnabled} />

                <LifePackageJson onEdit={handleJsonEdit} />

                <Suspense fallback={<SectionFallback />}>
                  <ChangelogProTier />
                </Suspense>

                <AchievementList allAchievements={allAchievements} unlocked={unlocked} />
              </>
            )}
          </main>

          <Footer />
        </div>
      </div>
    </ErrorBoundary>
  );
}
