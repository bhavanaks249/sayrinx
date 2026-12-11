import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

/**
 * A product screen shown as a lifted card. Screens are pictures of the real UI with sample data,
 * so the alt text says what the screen shows and the caption says the data is an example.
 */
export function ScreenFrame({
  src,
  alt,
  caption,
  kind = "desktop",
  sizes = "(max-width: 1023px) 100vw, 60vw",
  priority,
  children,
  className,
}: {
  src: StaticImageData;
  alt: string;
  caption?: ReactNode;
  kind?: "desktop" | "phone" | "widget";
  sizes?: string;
  priority?: boolean;
  children?: ReactNode; // hotspots
  className?: string;
}) {
  return (
    <figure className={`screen screen--${kind} ${className ?? ""}`}>
      <div className="screen__glass">
        <Image src={src} alt={alt} sizes={sizes} priority={priority} placeholder="blur" className="screen__img" />
        {children}
      </div>
      {caption && <figcaption className="screen__caption t-caption">{caption}</figcaption>}
    </figure>
  );
}
