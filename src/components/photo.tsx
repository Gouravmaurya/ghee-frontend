import Image from 'next/image';
import { cn } from 'cn';
import type { PhotoSlot } from '@/lib/photos';

/**
 * A graded photograph that fills its box, or, while the photo has not been shot
 * yet, a flat warm block at the same size that names the missing shot. The box
 * always comes from the parent (aspect ratio or explicit size), so swapping a
 * placeholder for the real file never moves the layout.
 */
export function Photo({
  photo,
  sizes,
  priority = false,
  className,
  imgClassName,
  position,
  grade = true,
}: {
  photo: PhotoSlot;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** object-position, for steering a crop toward the subject. Omit to set it with classes. */
  position?: string;
  /** Studio shots arrive graded and sit on a matching flat backdrop; grading
      them again would part the photo from its frame. */
  grade?: boolean;
}) {
  return (
    <div className={cn('relative overflow-hidden', className)}>
      {photo.src ? (
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          className={cn(grade && 'photo-grade', 'object-cover', imgClassName)}
          style={position ? { objectPosition: position } : undefined}
        />
      ) : (
        <div
          role="img"
          aria-label={photo.alt}
          className="absolute inset-0 flex items-end bg-quiet p-4 text-sm text-ink-muted"
        >
          <span>Photo to come: {photo.alt.toLowerCase()}</span>
        </div>
      )}
    </div>
  );
}
