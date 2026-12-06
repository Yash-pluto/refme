"use client";

import {
  useCallback,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

export interface BranchedMenuChild {
  value: string;
  label: string;
  icon?: ReactNode;
}

export interface BranchedMenuItem {
  label: string;
  value?: string;
  children?: BranchedMenuChild[];
}

interface BranchedMenuProps {
  items: BranchedMenuItem[];
  activeValue?: string;
  defaultActive?: string;
  defaultOpen?: number | number[];
  onSelect?: (value: string, isGroup: boolean) => void;
  color?: string;
  accentColor?: string;
  lineColor?: string;
  width?: number;
  rowHeight?: number;
  indent?: number;
  trunk?: number;
  radius?: number;
  lineWidth?: number;
  fontSize?: number;
  drawDuration?: number;
  foldDuration?: number;
  ariaLabel?: string;
  className?: string;
}

const PAD = 6;
const MARK = 16;

function toOpenSet(open: number | number[]) {
  return new Set(Array.isArray(open) ? open : open >= 0 ? [open] : []);
}

export default function BranchedMenu({
  items,
  activeValue,
  defaultActive = "",
  defaultOpen = 0,
  onSelect,
  color = "#f5f5f5",
  accentColor = "#C699FF",
  lineColor = "#3f3f46",
  width = 240,
  rowHeight = 32,
  indent = 36,
  trunk = 14,
  radius = 9,
  lineWidth = 1.5,
  fontSize = 13,
  drawDuration = 400,
  foldDuration = 300,
  ariaLabel = "Branched navigation",
  className = "",
}: BranchedMenuProps) {
  const [openOverrides, setOpenOverrides] = useState<Map<number, boolean>>(
    () => new Map(),
  );
  const defaultOpenSet = useMemo(
    () => toOpenSet(defaultOpen),
    [defaultOpen],
  );
  const isSectionOpen = useCallback(
    (index: number) =>
      openOverrides.get(index) ?? defaultOpenSet.has(index),
    [defaultOpenSet, openOverrides],
  );
  const [selectedValue, setSelectedValue] = useState(defaultActive);
  const active = activeValue ?? selectedValue;
  const activeSection = items.findIndex(
    (item) =>
      item.value === active ||
      item.children?.some((child) => child.value === active),
  );
  const navRef = useRef<HTMLElement>(null);
  const heads = useRef<(HTMLButtonElement | null)[]>([]);
  const markerRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const placeMarker = () => {
      const marker = markerRef.current;
      const activeHeading = heads.current[activeSection];
      if (!marker) return;

      const isShown =
        activeSection >= 0 && isSectionOpen(activeSection);
      if (isShown && activeHeading) {
        marker.style.top = `${
          activeHeading.offsetTop + (activeHeading.offsetHeight - MARK) / 2
        }px`;
      }
      marker.toggleAttribute("data-on", isShown);
    };

    placeMarker();
    const observer = new ResizeObserver(placeMarker);
    if (navRef.current) observer.observe(navRef.current);
    return () => observer.disconnect();
  }, [activeSection, defaultOpenSet, isSectionOpen, items]);

  const select = (value: string, isGroup = false) => {
    setSelectedValue(value);
    onSelect?.(value, isGroup);
  };

  const toggle = (index: number) => {
    setOpenOverrides((current) => {
      const next = new Map(current);
      next.set(index, !isSectionOpen(index));
      return next;
    });
  };

  const cornerRadius = Math.min(radius, rowHeight / 2 - 2);
  const endX = indent - 8;
  const rowY = (index: number) => PAD + index * rowHeight + rowHeight / 2;
  const branch = (index: number) =>
    `M ${trunk} ${rowY(index) - cornerRadius} A ${cornerRadius} ${cornerRadius} 0 0 0 ${trunk + cornerRadius} ${rowY(index)} H ${endX}`;
  const reach = (index: number) =>
    `M ${trunk} 0 V ${rowY(index) - cornerRadius} A ${cornerRadius} ${cornerRadius} 0 0 0 ${trunk + cornerRadius} ${rowY(index)} H ${endX}`;
  const pathLength = (index: number) =>
    rowY(index) -
    cornerRadius +
    (Math.PI * cornerRadius) / 2 +
    (endX - trunk - cornerRadius);

  const style = {
    "--bm-w": `${width}px`,
    "--bm-ink": color,
    "--bm-accent": accentColor,
    "--bm-line": lineColor,
    "--bm-font": `${fontSize}px`,
    "--bm-row": `${rowHeight}px`,
    "--bm-indent": `${indent}px`,
    "--bm-line-w": lineWidth,
    "--bm-draw": `${drawDuration}ms`,
    "--bm-muted": `color-mix(in srgb, ${color} 55%, transparent)`,
    "--bm-fold": `${foldDuration}ms`,
  } as CSSProperties;

  return (
    <nav
      ref={navRef}
      aria-label={ariaLabel}
      className={`relative flex w-full max-w-[min(var(--bm-w),100%)] flex-col pl-3.5 leading-[1.2] [color:var(--bm-ink)] [font-family:inherit] [font-size:var(--bm-font)] before:absolute before:bottom-0 before:left-0 before:top-2 before:w-0.5 before:rounded-[1px] before:[background:linear-gradient(to_bottom,var(--bm-line)_0%,var(--bm-line)_55%,transparent_100%)] before:content-[''] ${className}`}
      style={style}
    >
      <span
        ref={markerRef}
        className="absolute -top-px left-0 z-[1] h-4 w-0.5 rounded-[1px] opacity-0 [background:var(--bm-accent)] [transition:top_220ms_cubic-bezier(0.23,1,0.32,1),opacity_150ms_ease] data-[on]:opacity-100 motion-reduce:[transition:opacity_150ms_ease]"
        aria-hidden="true"
      />
      {items.map((item, index) => {
        const children = item.children ?? [];
        const hasChildren = children.length > 0;
        const isOpen = hasChildren && isSectionOpen(index);
        const isActive = item.value === active;
        const isActiveChild = Boolean(
          children?.some((child) => child.value === active),
        );
        const bodyHeight = hasChildren
          ? PAD * 2 + children.length * rowHeight
          : 0;

        return (
          <div
            key={item.value ?? item.label}
            className="group/section flex flex-col"
            data-open={isOpen ? "" : undefined}
          >
            <button
              ref={(element) => {
                heads.current[index] = element;
              }}
              type="button"
              className="m-0 block w-full cursor-pointer border-0 bg-transparent py-[9px] text-left font-medium outline-none [color:var(--bm-muted)] [font-family:inherit] [font-size:calc(var(--bm-font)+1px)] [-webkit-tap-highlight-color:transparent] [transition:color_200ms_ease] group-data-[open]/section:[color:var(--bm-ink)] data-[active]:[color:var(--bm-accent)] hover:[color:var(--bm-ink)]"
              aria-expanded={hasChildren ? isOpen : undefined}
              aria-current={isActive ? "true" : undefined}
              data-active={isActive || isActiveChild ? "" : undefined}
              onClick={() => {
                if (hasChildren) toggle(index);
                if (item.value) select(item.value, hasChildren);
              }}
            >
              {item.label}
            </button>
            {hasChildren ? (
              <div className="grid [grid-template-rows:0fr] [transition:grid-template-rows_var(--bm-fold)_cubic-bezier(0.23,1,0.32,1)] group-data-[open]/section:[grid-template-rows:1fr] motion-reduce:transition-none">
                <div className="min-h-0 overflow-hidden">
                  <div
                    className="relative box-border py-1.5"
                    style={{ height: bodyHeight }}
                  >
                    <svg
                      className="pointer-events-none absolute left-0 top-0 overflow-visible opacity-0 [transition:opacity_200ms_ease] group-data-[open]/section:opacity-100 group-data-[open]/section:[transition:opacity_250ms_ease_100ms]"
                      width={indent}
                      height={bodyHeight}
                      aria-hidden="true"
                    >
                      <path
                        className="fill-none [stroke:var(--bm-line)] [stroke-width:var(--bm-line-w)] [stroke-linecap:round] [stroke-linejoin:round]"
                        d={`M ${trunk} 0 V ${rowY(children.length - 1) - cornerRadius}`}
                      />
                      {children.map((child, childIndex) => (
                        <path
                          key={child.value}
                          className="fill-none [stroke:var(--bm-line)] [stroke-width:var(--bm-line-w)] [stroke-linecap:round] [stroke-linejoin:round]"
                          d={branch(childIndex)}
                        />
                      ))}
                      {children.map((child, childIndex) => (
                        <path
                          key={child.value}
                          className="fill-none [stroke:var(--bm-accent)] [stroke-width:var(--bm-line-w)] [stroke-linecap:round] [stroke-linejoin:round] [transition:stroke-dashoffset_var(--bm-draw)_cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none"
                          d={reach(childIndex)}
                          style={{
                            strokeDasharray: pathLength(childIndex),
                            strokeDashoffset:
                              child.value === active
                                ? 0
                                : pathLength(childIndex),
                          }}
                        />
                      ))}
                    </svg>
                    {children.map((child) => (
                      <button
                        key={child.value}
                        type="button"
                        className="m-0 box-border flex w-full cursor-pointer items-center gap-2 border-0 bg-transparent py-0 pr-0 text-left outline-none [height:var(--bm-row)] [padding-left:var(--bm-indent)] [color:var(--bm-muted)] [font-family:inherit] [-webkit-tap-highlight-color:transparent] [transition:color_200ms_ease] hover:[color:var(--bm-ink)] data-[active]:font-medium data-[active]:[color:var(--bm-accent)]"
                        aria-current={child.value === active ? "true" : undefined}
                        data-active={
                          child.value === active ? "" : undefined
                        }
                        tabIndex={isOpen ? 0 : -1}
                        onClick={() => select(child.value)}
                      >
                        {child.icon ? (
                          <span className="inline-flex flex-none" aria-hidden="true">
                            {child.icon}
                          </span>
                        ) : null}
                        <span className="whitespace-nowrap">{child.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        );
      })}
    </nav>
  );
}
