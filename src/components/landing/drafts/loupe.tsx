'use client';

import { useState } from 'react';
import type { PhotoSlot } from '@/lib/photos';
import { Photo } from '@/components/photo';

/**
 * A round lens that follows the pointer (or a finger) over a photograph and
 * shows it magnified. Used as "through the glass" in B and the grain loupe in
 * D. Without a pointer it rests in the middle, so the effect is never hidden.
 */
export function Loupe({
  photo,
  zoom = 2.5,
  size = 220,
  className = '',
  imgClassName = '',
  lensClassName = '',
  sizes,
  grade = true,
}: {
  photo: PhotoSlot;
  zoom?: number;
  size?: number;
  className?: string;
  imgClassName?: string;
  lensClassName?: string;
  sizes: string;
  grade?: boolean;
}) {
  const [at, setAt] = useState({ x: 0.5, y: 0.5 });
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setAt({ x: Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y: Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)) });
  };

  return (
    <div className={`relative touch-pan-y overflow-hidden ${className}`} onPointerMove={move} onPointerDown={move}>
      <Photo photo={photo} sizes={sizes} grade={grade} className="size-full" imgClassName={imgClassName} />
      {photo.src && (
        <div
          aria-hidden
          className={`pointer-events-none absolute rounded-full shadow-[0_10px_30px_rgb(0_0_0/0.35)] ${lensClassName}`}
          style={{
            width: size,
            height: size,
            left: `calc(${at.x * 100}% - ${size / 2}px)`,
            top: `calc(${at.y * 100}% - ${size / 2}px)`,
            backgroundImage: `url(${photo.src})`,
            backgroundSize: `${zoom * 100}%`,
            backgroundPosition: `${at.x * 100}% ${at.y * 100}%`,
          }}
        />
      )}
    </div>
  );
}
