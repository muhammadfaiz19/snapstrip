"use client";

import * as React from 'react';

/**
 * DotGrid
 *
 * A subtle background grid of dots that brighten in proximity to the cursor.
 * Purely decorative (pointer-events: none) — place it behind content inside a
 * `relative` container. Ported & themed for SnapStrip — no Framer.
 */

export interface DotGridProps {
  dotColor?: string;
  dotSize?: number;
  spacing?: number;
  proximityRadius?: number;
  maxOpacity?: number;
  backgroundOpacity?: number;
  /** ms a dot lingers after the cursor leaves (0 = instant). */
  fadeDelay?: number;
  className?: string;
}

interface Dot {
  x: number;
  y: number;
  key: string;
}

export function DotGrid({
  dotColor = '#FFFFFF',
  dotSize = 4,
  spacing = 56,
  proximityRadius = 150,
  maxOpacity = 1,
  backgroundOpacity = 0.12,
  fadeDelay = 0,
  className,
}: DotGridProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = React.useState({ x: -1e3, y: -1e3 });
  const [dimensions, setDimensions] = React.useState({ width: 0, height: 0 });
  const [fadingDots, setFadingDots] = React.useState<Map<string, number>>(new Map());
  const activeRef = React.useRef<Set<string>>(new Set());

  // Measure container.
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const { width, height } = entry.contentRect;
      React.startTransition(() => setDimensions({ width, height }));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Track cursor (window-level so the glow follows even over sibling content).
  React.useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      React.startTransition(() =>
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top }),
      );
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  const dots = React.useMemo<Dot[]>(() => {
    const result: Dot[] = [];
    const cols = Math.ceil(dimensions.width / spacing);
    const rows = Math.ceil(dimensions.height / spacing);
    for (let row = 0; row < rows; row += 1) {
      for (let col = 0; col < cols; col += 1) {
        result.push({
          x: col * spacing + spacing / 2,
          y: row * spacing + spacing / 2,
          key: `${col}-${row}`,
        });
      }
    }
    return result;
  }, [dimensions.width, dimensions.height, spacing]);

  // Maintain the set of fading dots.
  React.useEffect(() => {
    if (fadeDelay === 0) return;
    const nextActive = new Set<string>();
    dots.forEach((dot) => {
      const distance = Math.hypot(mousePos.x - dot.x, mousePos.y - dot.y);
      if (distance <= proximityRadius) nextActive.add(dot.key);
    });

    setFadingDots((prev) => {
      const next = new Map(prev);
      nextActive.forEach((key) => next.delete(key));
      const now = Date.now();
      activeRef.current.forEach((key) => {
        if (!nextActive.has(key) && !next.has(key)) next.set(key, now);
      });
      return next;
    });
    activeRef.current = nextActive;
  }, [mousePos, dots, proximityRadius, fadeDelay]);

  // Drive the fade-out.
  React.useEffect(() => {
    if (fadeDelay === 0 || fadingDots.size === 0) return;
    let frame = 0;
    const animate = () => {
      const now = Date.now();
      setFadingDots((prev) => {
        let changed = false;
        const next = new Map(prev);
        prev.forEach((start, key) => {
          if (now - start >= fadeDelay) {
            next.delete(key);
            changed = true;
          }
        });
        return changed ? next : prev;
      });
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [fadingDots.size, fadeDelay]);

  const getOpacity = (dot: Dot) => {
    const distance = Math.hypot(mousePos.x - dot.x, mousePos.y - dot.y);
    if (distance > proximityRadius) {
      if (fadeDelay > 0 && fadingDots.has(dot.key)) {
        const elapsed = Date.now() - (fadingDots.get(dot.key) as number);
        const fadeProgress = Math.min(elapsed / fadeDelay, 1);
        return Math.max(backgroundOpacity, maxOpacity * (1 - fadeProgress));
      }
      return backgroundOpacity;
    }
    const hoverOpacity = (1 - distance / proximityRadius) * maxOpacity;
    return Math.max(backgroundOpacity, hoverOpacity);
  };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {dots.map((dot) => (
        <div
          key={dot.key}
          style={{
            position: 'absolute',
            left: dot.x,
            top: dot.y,
            width: dotSize,
            height: dotSize,
            borderRadius: '50%',
            background: dotColor,
            opacity: getOpacity(dot),
            transform: 'translate(-50%, -50%)',
            transition: 'opacity 0.2s ease-out',
            pointerEvents: 'none',
          }}
        />
      ))}
    </div>
  );
}