/* Green terminal-themed confetti burst — dynamically loaded with reduced-motion guard */
import { shouldReduceMotion } from "./motionGuards";

export function fireTerminalConfetti(): void {
  if (shouldReduceMotion()) return;
  const colors = ["#00ff41", "#00cc33", "#009926", "#33ff66", "#66ff99"];

  void import("canvas-confetti").then(({ default: confetti }) => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors,
      shapes: ["square"],
      scalar: 0.8,
      gravity: 1.2,
      ticks: 150,
    });

    setTimeout(() => {
      if (shouldReduceMotion()) return;
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors,
        shapes: ["square"],
        scalar: 0.7,
        gravity: 1.2,
        ticks: 150,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors,
        shapes: ["square"],
        scalar: 0.7,
        gravity: 1.2,
        ticks: 150,
      });
    }, 200);
  });
}
