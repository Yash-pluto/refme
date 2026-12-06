"use client";

import {
  cloneElement,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface WarmTooltipProps {
  content: ReactNode;
  children: ReactElement<Record<string, unknown>>;
  delay?: number;
  longPress?: number;
  className?: string;
  style?: CSSProperties;
}

interface TooltipPosition {
  left: number;
  top: number;
  arrowLeft: number;
  side: "top" | "bottom";
}

const MARGIN = 8;
const GAP = 8;
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export default function WarmTooltip({
  content,
  children,
  delay = 350,
  longPress = 500,
  className = "",
  style,
}: WarmTooltipProps) {
  const id = useId();
  const reducedMotion = useReducedMotion();
  const triggerRef = useRef<HTMLSpanElement>(null);
  const bubbleRef = useRef<HTMLSpanElement>(null);
  const showTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<TooltipPosition | null>(null);

  const clearTimers = useCallback(() => {
    if (showTimer.current) clearTimeout(showTimer.current);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    showTimer.current = null;
    hideTimer.current = null;
  }, []);

  const show = useCallback(() => {
    clearTimers();
    setOpen(true);
  }, [clearTimers]);

  const hide = useCallback(() => {
    clearTimers();
    setOpen(false);
    setPosition(null);
  }, [clearTimers]);

  const scheduleShow = useCallback(() => {
    clearTimers();
    showTimer.current = setTimeout(show, delay);
  }, [clearTimers, delay, show]);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    const bubble = bubbleRef.current;
    if (!trigger || !bubble) return;

    const triggerRect = trigger.getBoundingClientRect();
    const { width, height } = bubble.getBoundingClientRect();
    const topSpace = triggerRect.top;
    const bottomSpace = window.innerHeight - triggerRect.bottom;
    const side =
      topSpace >= height + GAP + MARGIN || topSpace >= bottomSpace
        ? "top"
        : "bottom";
    const unclampedTop =
      side === "top"
        ? triggerRect.top - height - GAP
        : triggerRect.bottom + GAP;
    const left = clamp(
      triggerRect.left + triggerRect.width / 2 - width / 2,
      MARGIN,
      Math.max(MARGIN, window.innerWidth - width - MARGIN),
    );

    setPosition({
      left,
      top: clamp(
        unclampedTop,
        MARGIN,
        Math.max(MARGIN, window.innerHeight - height - MARGIN),
      ),
      arrowLeft: clamp(triggerRect.left + triggerRect.width / 2 - left, 10, width - 10),
      side,
    });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [open, updatePosition, content]);

  useEffect(() => clearTimers, [clearTimers]);

  const describedBy = children.props["aria-describedby"] as string | undefined;
  const tabIndex = children.props["tabIndex"] as number | undefined;
  const trigger = cloneElement(children, {
    "aria-describedby": open ? id : describedBy,
    tabIndex: tabIndex ?? 0,
  });

  return (
    <>
      <span
        ref={triggerRef}
        className={`relative inline-flex align-middle touch-manipulation [-webkit-tap-highlight-color:transparent] ${className}`}
        style={style}
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") scheduleShow();
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "touch") return;
          hideTimer.current = setTimeout(() => {
            if (!triggerRef.current?.matches(":focus-within")) hide();
          }, 80);
        }}
        onPointerDown={(event) => {
          if (event.pointerType !== "touch") return;
          touchStart.current = { x: event.clientX, y: event.clientY };
          showTimer.current = setTimeout(() => {
            touchStart.current = null;
            show();
          }, longPress);
        }}
        onPointerMove={(event) => {
          const start = touchStart.current;
          if (
            start &&
            Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10
          ) {
            touchStart.current = null;
            clearTimers();
          }
        }}
        onPointerUp={() => {
          touchStart.current = null;
          if (showTimer.current) clearTimeout(showTimer.current);
          showTimer.current = null;
        }}
        onPointerCancel={() => {
          touchStart.current = null;
          clearTimers();
        }}
        onFocusCapture={show}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            hide();
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") hide();
        }}
      >
        {trigger}
      </span>
      {typeof document !== "undefined"
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <motion.span
                  className="pointer-events-none fixed left-0 top-0 z-[9999] block w-max max-w-[calc(100vw-1rem)]"
                  style={{
                    left: position?.left ?? 0,
                    top: position?.top ?? 0,
                    visibility: position ? "visible" : "hidden",
                  }}
                  initial={{ opacity: 0, y: 4, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 2, scale: 0.98 }}
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 520, damping: 34, mass: 0.45 }
                  }
                >
                  <span
                    ref={bubbleRef}
                    id={id}
                    role="tooltip"
                    className="block max-w-[calc(100vw-1rem)] break-words rounded-lg border border-white/10 bg-zinc-900/95 px-2.5 py-1.5 text-xs font-medium leading-tight text-white shadow-xl shadow-black/20 backdrop-blur-md dark:border-zinc-200/20 dark:bg-zinc-100/95 dark:text-zinc-900"
                  >
                    {content}
                  </span>
                  {position ? (
                    <span
                      aria-hidden="true"
                      className={`absolute h-2 w-2 rotate-45 bg-zinc-900/95 dark:bg-zinc-100/95 ${
                        position.side === "top" ? "-bottom-1" : "-top-1"
                      }`}
                      style={{ left: position.arrowLeft - 4 }}
                    />
                  ) : null}
                </motion.span>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
