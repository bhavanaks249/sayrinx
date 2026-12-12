import Image, { type StaticImageData } from "next/image";
import { Icon } from "./Icon";

// shortcut: stock photos (Unsplash, photo ID at the end of each filename); swap the files and their alt text once real photos exist.
// Make new ones with design/grade-photo.py.
// Without a photo it is a grey box, hidden from screen readers.
// The box takes the photo's own shape, so nothing is cropped; only a layout that sets its height (hero, sign-in panel, tall card) crops.
export function PhotoPlaceholder({
  photo,
  small,
  sizes = "(max-width: 1023px) 100vw, 60vw",
  focus = "50% 50%",
  alt = "",
  tone = "light",
  className,
}: {
  photo?: StaticImageData;
  small?: StaticImageData; // the same photo, narrower. A static export has no image server to make one
  sizes?: string;
  focus?: string; // object-position: the part that stays in frame whatever shape the box is
  alt?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={`photo photo--${tone} ${className ?? ""}`} style={photo && { aspectRatio: `${photo.width} / ${photo.height}` }}>
      {photo ? (
        <picture>
          {small && <source srcSet={`${small.src} ${small.width}w, ${photo.src} ${photo.width}w`} sizes={sizes} />}
          <Image src={photo} alt={alt} fill placeholder="blur" className="photo__img" style={{ objectPosition: focus }} />
        </picture>
      ) : (
        <Icon name="user" />
      )}
    </div>
  );
}
