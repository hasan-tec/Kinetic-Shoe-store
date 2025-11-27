"use client";

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useCursor } from '@/context/CursorContext';
import clsx from 'clsx';

export default function Cursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const { cursorVariant } = useCursor();

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          x: e.clientX,
          y: e.clientY,
          xPercent: -50,
          yPercent: -50,
          duration: 0.1,
          ease: "power2.out"
        });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <div
      id="cursor"
      ref={cursorRef}
      className={clsx({
        'active': cursorVariant === 'active',
        'buy-mode': cursorVariant === 'buy',
      })}
    />
  );
}
