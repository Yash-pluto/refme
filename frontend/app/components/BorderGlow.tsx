"use client";

import {
  forwardRef,
  type HTMLAttributes,
  type PointerEvent as ReactPointerEvent,
} from "react";

interface BorderGlowProps extends HTMLAttributes<HTMLDivElement> {
  contentClassName?: string;
  sweep?: boolean;
}

const BorderGlow = forwardRef<HTMLDivElement, BorderGlowProps>(
  (
    {
      children,
      className = "",
      contentClassName = "",
      sweep = false,
      onPointerMove,
      onPointerLeave,
      ...props
    },
    ref,
  ) => {
    const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
      const { width, height, left, top } =
        event.currentTarget.getBoundingClientRect();
      const x = event.clientX - left;
      const y = event.clientY - top;
      const angle =
        (Math.atan2(y - height / 2, x - width / 2) * 180) / Math.PI + 90;
      const edgeDistance = Math.min(x, y, width - x, height - y);
      const intensity = Math.max(0, Math.min(1, (48 - edgeDistance) / 32));

      event.currentTarget.style.setProperty(
        "--border-glow-angle",
        `${angle}deg`,
      );
      event.currentTarget.style.setProperty(
        "--border-glow-opacity",
        `${intensity}`,
      );
      onPointerMove?.(event);
    };

    const handlePointerLeave = (event: ReactPointerEvent<HTMLDivElement>) => {
      event.currentTarget.style.setProperty("--border-glow-opacity", "0");
      onPointerLeave?.(event);
    };

    return (
      <div
        {...props}
        ref={ref}
        className={`border-glow-card ${sweep ? "border-glow-card--sweep" : ""} ${className}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <div className={`border-glow-card__content ${contentClassName}`}>
          {children}
        </div>
      </div>
    );
  },
);

BorderGlow.displayName = "BorderGlow";

export default BorderGlow;
