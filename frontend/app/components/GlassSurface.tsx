"use client";

import dynamic from "next/dynamic";
import type { HTMLAttributes } from "react";

export const LiquidGlassLayer = dynamic(
  () =>
    import("../../src/lib/liquid-glass/glass-layer").then(
      (module) => module.GlassLayer,
    ),
  { ssr: false },
);

const surfaceOptics = {
  refraction: 0.65,
  dispersion: 0.2,
  rim: 0.8,
  reflection: 0.6,
};

export function GlassSurface({
  children,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      data-glass-host=""
      className={className}
    >
      <LiquidGlassLayer
        material="clear"
        tint={0.12}
        blur={3}
        swell={false}
        pull={false}
        optics={surfaceOptics}
      />
      {children}
    </div>
  );
}
