/* Sound toggle button — mute/unmute sound effects */
import { Volume2, VolumeX } from "lucide-react";

interface SoundToggleProps {
  enabled: boolean;
  onToggle: () => void;
}

export function SoundToggle({ enabled, onToggle }: SoundToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={enabled ? "Mute sounds" : "Enable sounds"}
      aria-pressed={enabled}
      className="fixed top-4 right-4 z-[60] border border-terminal/40 bg-black/90
                 p-2.5 text-terminal/85 hover:text-terminal hover:border-terminal/70
                 transition-all cursor-pointer"
      title={enabled ? "Mute sounds" : "Enable sounds"}
    >
      {enabled ? (
        <Volume2 className="w-4 h-4" aria-hidden="true" />
      ) : (
        <VolumeX className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
}
