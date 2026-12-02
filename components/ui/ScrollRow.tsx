"use client";

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

interface ScrollRowProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Baris horizontal yang bisa digeser dengan:
 * - drag mouse, scroll wheel (vertikal → horizontal), swipe di touch,
 * - tombol panah (muncul saat masih ada konten tersembunyi),
 * - scrollbar tipis yang terlihat.
 * `touch-action: pan-x` menjaga swipe tetap native di perangkat sentuh.
 */
export const ScrollRow = ({ children, className = '' }: ScrollRowProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const dragState = useRef({ down: false, startX: 0, startLeft: 0, moved: false });
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(false);

  const updateEdges = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 2);
    setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    updateEdges();
    const onScroll = () => updateEdges();
    el.addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(updateEdges);
    ro.observe(el);
    // Konten bisa berubah (ganti kategori), cek ulang.
    const t = setTimeout(updateEdges, 80);
    return () => {
      el.removeEventListener('scroll', onScroll);
      ro.disconnect();
      clearTimeout(t);
    };
  }, [updateEdges, children]);

  const onPointerDown = (e: React.PointerEvent) => {
    // Hanya mouse: touch tetap pakai swipe native.
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    dragState.current = { down: true, startX: e.clientX, startLeft: el.scrollLeft, moved: false };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const s = dragState.current;
    if (!s.down) return;
    const el = ref.current;
    if (!el) return;
    const dx = e.clientX - s.startX;
    if (Math.abs(dx) > 4) s.moved = true;
    el.scrollLeft = s.startLeft - dx;
  };

  const endDrag = () => {
    dragState.current.down = false;
  };

  // Cegah "klik" palsu setelah drag.
  const onClickCapture = (e: React.MouseEvent) => {
    if (dragState.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragState.current.moved = false;
    }
  };

  const onWheel = (e: React.WheelEvent) => {
    const el = ref.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      el.scrollLeft += e.deltaY;
    }
  };

  const scrollBy = (dir: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.7, 160), behavior: 'smooth' });
  };

  return (
    <div className={`relative ${className}`}>
      <div
        ref={ref}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onWheel={onWheel}
        className="flex gap-2 overflow-x-auto thin-scrollbar py-1 cursor-grab active:cursor-grabbing select-none"
        style={{ touchAction: 'pan-x' }}
      >
        {children}
      </div>

      {canLeft && (
        <button
          type="button"
          onClick={() => scrollBy(-1)}
          aria-label="Geser ke kiri"
          className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 items-center justify-center rounded-full bg-white shadow-lg border border-neutral-200 text-neutral-500 hover:text-primary transition-all"
        >
          <FiChevronLeft className="w-4 h-4" />
        </button>
      )}
      {canRight && (
        <button
          type="button"
          onClick={() => scrollBy(1)}
          aria-label="Geser ke kanan"
          className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 items-center justify-center rounded-full bg-white shadow-lg border border-neutral-200 text-neutral-500 hover:text-primary transition-all"
        >
          <FiChevronRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};