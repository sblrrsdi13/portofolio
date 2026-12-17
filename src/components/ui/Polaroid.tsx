'use client';
import { useRef } from 'react';
import Image from 'next/image';
export function Polaroid({
  src,
  alt,
  caption,
  hero = false,
}: {
  src: string;
  alt: string;
  caption: string;
  hero?: boolean;
}) {
  const drag = useRef<{ x: number; y: number } | null>(null);
  function release(e: React.PointerEvent<HTMLElement>) {
    drag.current = null;
    e.currentTarget.style.removeProperty('translate');
  }
  return (
    <figure
      className="print"
      onPointerDown={(e) => {
        if (
          e.pointerType !== 'mouse' ||
          e.button !== 0 ||
          !matchMedia('(min-width: 1031px)').matches
        )
          return;
        drag.current = { x: e.clientX, y: e.clientY };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!drag.current) return;
        const x = Math.min(48, Math.max(-22, e.clientX - drag.current.x));
        const y = Math.min(65, Math.max(-65, e.clientY - drag.current.y));
        e.currentTarget.style.translate = x + 'px ' + y + 'px';
      }}
      onLostPointerCapture={release}
      onPointerUp={release}
      onPointerCancel={release}
    >
      <Image
        draggable={false}
        src={src}
        alt={alt}
        width={560}
        height={hero ? 560 : 840}
        sizes={
          hero
            ? '(max-width: 760px) 32vw, (max-width: 1280px) 16vw, 205px'
            : undefined
        }
        loading={hero ? 'eager' : 'lazy'}
        unoptimized={!hero}
      />
      {caption}
    </figure>
  );
}
