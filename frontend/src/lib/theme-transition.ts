type SweepModule = typeof import("./liquid-glass/glass-sweep");

const REFME_WAVE = {
  dark: ["#17101F", "#6F45D6", "#C699FF", "#F1E9FF"],
  light: ["#211533", "#6F45D6", "#C699FF", "#FFFCFF"],
} as const;

let sweepModule: Promise<SweepModule> | null = null;

function loadSweep() {
  if (!sweepModule) {
    sweepModule = import("./liquid-glass/glass-sweep");
    void sweepModule.catch(() => {
      sweepModule = null;
    });
  }
  return sweepModule;
}

export function warmThemeTransition(): void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  void loadSweep().catch((error: unknown) => {
    console.error("Could not preload the liquid theme transition.", error);
  });
}

export async function playThemeTransition(
  control: HTMLElement,
  theme: "light" | "dark",
  change: () => void,
): Promise<boolean> {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (document.documentElement.hasAttribute("data-sweep")) return true;

  const { sweepFrom, sweepPage } = await loadSweep();
  if (!control.isConnected) return false;

  const origin = sweepFrom(control, "center");
  return sweepPage({
    ...origin,
    from: "center",
    colors: REFME_WAVE[theme],
    tune: {
      gather: 260,
      hold: 1,
      strike: 1,
      snap: 220,
      release: 200,
      run: 1100,
      wave: {
        travel: 1.7,
        anticipation: 0.25,
        amplitude: 26,
        lensWidth: 112,
        blur: 12,
        blurAhead: 48,
        blurBehind: 135,
        particleCount: 36,
        particleLife: 1.3,
      },
    },
    work: Promise.resolve(),
    change,
  });
}
