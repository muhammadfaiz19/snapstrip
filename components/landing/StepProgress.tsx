"use client";

import * as React from 'react';
import { motion } from 'framer-motion';

/**
 * StepProgress
 *
 * An animated process indicator: a connecting line that fills up while each
 * node "completes" (icon → check). Loops by default. Switches to a vertical
 * layout below `mobileAt` px. Ported & themed for SnapStrip — no Framer.
 */

export interface StepProgressItem {
  number?: string;
  title: string;
  description?: string;
  /** Idle content shown inside the node (e.g. an icon). Falls back to the step number. */
  icon?: React.ReactNode;
}

export interface StepProgressProps {
  steps: StepProgressItem[];
  playback?: 'loop' | 'once';
  /** Seconds the line takes to travel between two nodes. */
  stepDuration?: number;
  /** Hold after a node completes, in seconds. */
  stepPause?: number;
  /** Delay before the first run, in seconds. */
  startDelay?: number;
  /** Hold after the last node before restarting (loop only), in seconds. */
  loopPause?: number;
  /** Switch to vertical layout below this width. */
  mobileAt?: number;

  baseColor?: string;
  progressColor?: string;
  nodeSize?: number;
  nodeRadius?: number;
  nodeBackground?: string;
  nodeStrokeColor?: string;
  nodeStrokeWidth?: number;
  activeBackgroundColor?: string;
  activeStrokeColor?: string;
  checkColor?: string;
  idleColor?: string;
  numberColor?: string;
  titleColor?: string;
  descriptionColor?: string;
  showShadow?: boolean;
  shadow?: string;
  className?: string;
}

const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

const pad = (n: number) => String(n).padStart(2, '0');

function CheckIcon({ color }: { color: string }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12.5 9.2 17 19 7" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StepProgress({
  steps,
  playback = 'loop',
  stepDuration = 1.1,
  stepPause = 0.22,
  startDelay = 0.8,
  loopPause = 1.8,
  mobileAt = 640,
  baseColor = 'rgba(255,255,255,0.12)',
  progressColor = '#7C3AED',
  nodeSize = 56,
  nodeRadius = 18,
  nodeBackground = '#262626',
  nodeStrokeColor = 'rgba(255,255,255,0.14)',
  nodeStrokeWidth = 3,
  activeBackgroundColor = '#7C3AED',
  activeStrokeColor = '#7C3AED',
  checkColor = '#FFFFFF',
  idleColor = '#FFFFFF',
  numberColor = '#EC4899',
  titleColor = '#FFFFFF',
  descriptionColor = '#A3A3A3',
  showShadow = true,
  shadow = '0 8px 24px rgba(124,58,237,0.25)',
  className,
}: StepProgressProps) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const nodeRefs = React.useRef<Array<HTMLDivElement | null>>([]);

  const safeSteps = steps.length ? steps : [{ title: 'Step' }];
  const count = safeSteps.length;

  const [containerWidth, setContainerWidth] = React.useState(0);
  const [vertical, setVertical] = React.useState(false);
  const [verticalTrack, setVerticalTrack] = React.useState({ top: nodeSize / 2, height: 0 });
  const [progress, setProgress] = React.useState(0);
  const [completed, setCompleted] = React.useState(-1);
  const [resetting, setResetting] = React.useState(false);

  // Measure width → decide layout.
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const update = (width: number) => {
      setContainerWidth(width);
      setVertical(width <= mobileAt);
    };
    update(el.getBoundingClientRect().width);
    const observer = new ResizeObserver((entries) =>
      update(entries[0]?.contentRect.width ?? el.clientWidth),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mobileAt]);

  // Measure vertical track between first & last node centers.
  React.useLayoutEffect(() => {
    if (!vertical) return;
    const root = rootRef.current;
    const first = nodeRefs.current[0];
    const last = nodeRefs.current[count - 1];
    if (!root || !first || !last) return;

    const measure = () => {
      const rootRect = root.getBoundingClientRect();
      const firstRect = first.getBoundingClientRect();
      const lastRect = last.getBoundingClientRect();
      const top = firstRect.top - rootRect.top + firstRect.height / 2;
      const lastCenter = lastRect.top - rootRect.top + lastRect.height / 2;
      setVerticalTrack({ top, height: Math.max(0, lastCenter - top) });
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    nodeRefs.current.forEach((n) => n && observer.observe(n));
    return () => observer.disconnect();
  }, [vertical, count, nodeSize]);

  // Playback loop.
  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    let cancelled = false;

    const run = async () => {
      do {
        setResetting(true);
        setProgress(0);
        setCompleted(-1);
        await wait(550);
        if (cancelled) return;
        setResetting(false);
        await wait(Math.max(0, startDelay) * 1000);
        if (cancelled) return;
        setCompleted(0);
        await wait(340);

        for (let index = 1; index < count; index += 1) {
          if (cancelled) return;
          const travelMs = Math.max(50, stepDuration * 1000);
          const hSegment = count > 1 ? (containerWidth - 16 * (count - 1)) / (count - 1) : containerWidth;
          const segmentDistance = vertical
            ? Math.max(nodeSize + 8, 92)
            : Math.max(nodeSize, hSegment);
          const handoffMs = Math.min(280, Math.max(60, (travelMs * (nodeSize / 2)) / segmentDistance));

          setProgress(index / Math.max(1, count - 1));
          await wait(Math.max(0, travelMs - handoffMs));
          if (cancelled) return;
          setCompleted(index);
          await wait(handoffMs);
          if (cancelled) return;
          await wait(Math.max(0, stepPause) * 1000);
        }

        if (playback === 'once' || cancelled) return;
        await wait(Math.max(0, loopPause) * 1000);
      } while (!cancelled);
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [playback, count, stepDuration, stepPause, loopPause, startDelay, containerWidth, vertical, nodeSize]);

  const lineInset = nodeSize / 2;
  const horizontalInset =
    containerWidth > 0
      ? Math.max(nodeSize / 2, (containerWidth - 16 * Math.max(0, count - 1)) / Math.max(1, count) / 2)
      : nodeSize / 2;

  const directionStyle: React.CSSProperties = vertical
    ? { gridTemplateColumns: `${nodeSize}px minmax(0, 1fr)`, rowGap: 20, columnGap: 16 }
    : { gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))`, columnGap: 8 };

  const transition = resetting
    ? { duration: 0 }
    : { duration: Math.max(0.05, stepDuration), ease: [0.4, 0, 0.2, 1] as const };

  return (
    <div
      ref={rootRef}
      className={className}
      role="list"
      aria-label="Langkah-langkah"
      style={{
        position: 'relative',
        width: '100%',
        display: 'grid',
        alignItems: 'start',
        boxSizing: 'border-box',
        overflow: 'visible',
        minHeight: vertical ? undefined : 180,
        ...directionStyle,
      }}
    >
      {/* Inactive track */}
      <div
        aria-hidden="true"
        style={
          vertical
            ? {
                position: 'absolute',
                left: lineInset - 5,
                top: verticalTrack.top,
                height: verticalTrack.height,
                width: 10,
                background: baseColor,
                borderRadius: 999,
              }
            : {
                position: 'absolute',
                left: horizontalInset,
                right: horizontalInset,
                top: lineInset - 5,
                height: 10,
                background: baseColor,
                borderRadius: 999,
              }
        }
      />

      {/* Animated progress line */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={vertical ? { scaleY: progress, scaleX: 1 } : { scaleX: progress, scaleY: 1 }}
        transition={transition}
        style={
          vertical
            ? {
                position: 'absolute',
                left: lineInset - 5,
                top: verticalTrack.top,
                height: verticalTrack.height,
                width: 10,
                background: progressColor,
                borderRadius: 999,
                transformOrigin: 'top center',
              }
            : {
                position: 'absolute',
                left: horizontalInset,
                right: horizontalInset,
                top: lineInset - 5,
                height: 10,
                background: progressColor,
                borderRadius: 999,
                transformOrigin: 'left center',
              }
        }
      />

      {safeSteps.map((step, index) => {
        const done = index <= completed;
        const idleContent = step.icon ?? <span style={{ color: idleColor, fontWeight: 900, fontSize: nodeSize * 0.34 }}>{step.number ?? pad(index + 1)}</span>;

        return (
          <React.Fragment key={index}>
            <div
              ref={(el) => {
                nodeRefs.current[index] = el;
              }}
              role="listitem"
              style={{
                width: nodeSize,
                height: nodeSize,
                borderRadius: nodeRadius,
                border: `${nodeStrokeWidth}px solid ${done ? activeStrokeColor : nodeStrokeColor}`,
                background: done ? activeBackgroundColor : nodeBackground,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                boxSizing: 'border-box',
                position: 'relative',
                zIndex: 2,
                boxShadow: showShadow ? shadow : 'none',
                justifySelf: vertical ? 'start' : 'center',
                gridColumn: vertical ? 1 : index + 1,
                gridRow: vertical ? index + 1 : 1,
                transition: 'background 0.34s ease, border-color 0.34s ease, transform 0.34s ease',
                transform: done ? 'scale(1)' : 'scale(0.96)',
              }}
            >
              <div style={{ width: '55%', height: '55%', position: 'relative' }}>
                <motion.div
                  initial={false}
                  animate={{ opacity: done ? 0 : 1, scale: done ? 0.9 : 1, filter: done ? 'blur(3px)' : 'blur(0px)' }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  {idleContent}
                </motion.div>
                <motion.div
                  initial={false}
                  animate={{ opacity: done ? 1 : 0, scale: done ? 1 : 0.88, filter: done ? 'blur(0px)' : 'blur(3px)' }}
                  transition={{ duration: 0.36, delay: done ? 0.04 : 0, ease: [0.22, 1, 0.36, 1] }}
                  style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <CheckIcon color={checkColor} />
                </motion.div>
              </div>
            </div>

            <div
              style={{
                minWidth: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 6,
                textAlign: vertical ? 'left' : 'center',
                gridColumn: vertical ? 2 : index + 1,
                gridRow: vertical ? index + 1 : 2,
                paddingTop: vertical ? 0 : 18,
                alignSelf: vertical ? 'center' : 'start',
              }}
            >
              {step.number !== undefined && (
                <div style={{ color: numberColor, fontSize: 12, fontWeight: 900, letterSpacing: '0.1em' }}>
                  {step.number}
                </div>
              )}
              <div style={{ color: titleColor, fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
                {step.title}
              </div>
              {step.description && (
                <div style={{ color: descriptionColor, fontSize: 14, fontWeight: 500, lineHeight: 1.5 }}>
                  {step.description}
                </div>
              )}
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
}