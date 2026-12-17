import Image from 'next/image';
import type { ChooserProduct } from '@/components/jar-chooser';
import { Photo } from '@/components/photo';
import { jarCutout } from '@/lib/photos';

/**
 * A jar standing in a box whose height is the 1 litre jar's, so two jars in
 * equal boxes are in true proportion to each other. A product without a cutout
 * shows its own photograph instead.
 */
export function JarCut({
  jar,
  sizes = '320px',
  priority = false,
  className = '',
}: {
  jar: ChooserProduct;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  const cut = jarCutout(jar);
  if (!cut) {
    return jar.photo ? (
      <Photo photo={jar.photo} sizes={sizes} priority={priority} grade={false} className={`aspect-square h-[70%] rounded-3xl ${className}`} />
    ) : null;
  }
  return (
    <span className={`jar-cut ${className}`} style={{ height: `${cut.tall * 100}%` }}>
      <Image
        src={cut.src}
        alt={`The ${jar.size} jar of Rajghar ghee`}
        width={cut.width}
        height={cut.height}
        sizes={sizes}
        priority={priority}
      />
    </span>
  );
}
