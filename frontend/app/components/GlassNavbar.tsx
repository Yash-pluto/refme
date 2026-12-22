"use client";

import type { ReactNode } from "react";
import { LiquidGlassLayer } from "./GlassSurface";

interface GlassNavbarProps {
  children: ReactNode;
  className: string;
}

export default function GlassNavbar({ children, className }: GlassNavbarProps) {
  return (
    <header
      data-glass-host=""
      className={`refme-glass-navbar ${className}`}
    >
      <LiquidGlassLayer
        material="clear"
        tint={0.12}
        blur={3}
        swell={false}
        pull={false}
        optics={{
          refraction: 0.65,
          dispersion: 0.22,
          rim: 0.75,
          reflection: 0.55,
          saturation: 1.18,
        }}
      />
      {children}
    </header>
  );
}
