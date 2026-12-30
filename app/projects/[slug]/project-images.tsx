"use client";

import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { SectionHeading } from "../../../components/section-heading";
import { ImageModal } from "../../../components/ui/modal";
import type { ProjectImage } from "../../../data/projects";
import { layoutCollage, type Collage, type Tile } from "./collage";

interface ProjectImagesProps {
  title: string;
  images: ProjectImage[];
  /** Text between the first image and the rest. */
  children: ReactNode;
}

/** Width of the page's column in px. */
const COLUMN = 624;

/** All images share one viewer, so you can page through them. */
export function ProjectImages({ title, images, children }: ProjectImagesProps) {
  const [index, setIndex] = useState<number | null>(null);

  // A first image too small to fill the column joins the collage instead.
  const leadCount = images[0] && images[0].width < COLUMN ? images.length : 1;
  const lead = images.slice(0, leadCount);
  const gallery = images.slice(leadCount);

  return (
    <>
      {lead.length > 0 && <ImageCollage images={lead} onOpen={setIndex} eager />}

      {children}

      {gallery.length > 0 && (
        <section>
          <SectionHeading title="Images" />
          <ImageCollage images={gallery} onOpen={(i) => setIndex(i + leadCount)} />
        </section>
      )}

      <ImageModal images={images} index={index} title={title} onIndexChange={setIndex} />
    </>
  );
}

interface ImageCollageProps {
  images: ProjectImage[];
  onOpen: (index: number) => void;
  eager?: boolean;
}

function ImageCollage({ images, onOpen, eager }: ImageCollageProps) {
  const phone = useMemo(() => layoutCollage(images, { width: 342, gap: 6, aspectRatio: 1.15 }), [images]);
  const wide = useMemo(() => layoutCollage(images, { width: COLUMN, gap: 8, aspectRatio: 1.7 }), [images]);

  return (
    <div
      style={{ "--ratio": phone.aspectRatio, "--sm-ratio": wide.aspectRatio } as CSSProperties}
      className="relative aspect-(--ratio) sm:aspect-(--sm-ratio)"
    >
      {images.map((image, i) => (
        <button
          key={image.src}
          type="button"
          onClick={() => onOpen(i)}
          aria-label={`Enlarge: ${image.alt}`}
          style={tileStyle(phone, wide, i)}
          className="absolute left-(--x) top-(--y) h-(--h) w-(--w) cursor-zoom-in overflow-hidden rounded-md sm:left-(--sm-x) sm:top-(--sm-y) sm:h-(--sm-h) sm:w-(--sm-w)"
        >
          <Image
            src={image.src}
            alt=""
            width={image.width}
            height={image.height}
            sizes={`(max-width: 640px) ${Math.ceil(phone.tiles[i].width)}vw, ${Math.ceil((wide.tiles[i].width / 100) * COLUMN)}px`}
            loading={eager ? "eager" : "lazy"}
            className="size-full object-cover"
          />
        </button>
      ))}
    </div>
  );
}

function tileStyle(phone: Collage, wide: Collage, i: number): CSSProperties {
  const vars = (tile: Tile, prefix: string) => ({
    [`--${prefix}x`]: `${tile.left}%`,
    [`--${prefix}y`]: `${tile.top}%`,
    [`--${prefix}w`]: `${tile.width}%`,
    [`--${prefix}h`]: `${tile.height}%`,
  });
  return { ...vars(phone.tiles[i], ""), ...vars(wide.tiles[i], "sm-") } as CSSProperties;
}
