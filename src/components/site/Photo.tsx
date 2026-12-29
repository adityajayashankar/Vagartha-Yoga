import type { Picture } from "@/photos";

const set = (images: Picture["avif"]) =>
  images.map(({ src, width }) => `${src} ${width}w`).join(", ");

/**
 * A photograph hemmed with the temple teeth of the cloth's own border.
 *
 * The sizes are made ahead of time instead of by next/image. In Next.js 16.3.6
 * its optimizer hangs for good on any size whose first visitor leaves early.
 */
export default function Photo({
  src,
  alt,
  sizes,
  className = "",
}: {
  src: Picture;
  /** Leave empty where the words beside it already say what it shows. */
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={`photo ${className}`}>
      <div>
        <picture>
          <source type="image/avif" srcSet={set(src.avif)} sizes={sizes} />
          <img
            alt={alt}
            width={src.width}
            height={src.height}
            loading="lazy"
            decoding="async"
            sizes={sizes}
            srcSet={set(src.webp)}
            src={src.webp[1].src}
          />
        </picture>
      </div>
    </div>
  );
}
