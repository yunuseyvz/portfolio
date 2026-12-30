"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectImage } from "../../data/projects";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface ImageModalProps {
  images: ProjectImage[];
  /** Index of the open image, or null when closed. */
  index: number | null;
  title: string;
  onIndexChange: (index: number | null) => void;
}

const controlClass =
  "flex size-11 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary aria-disabled:cursor-default aria-disabled:text-muted-foreground/40 aria-disabled:hover:bg-transparent";

/**
 * Full-screen image viewer on the native <dialog>: the browser handles the
 * focus trap, Escape, the inert page behind it and returning focus.
 */
export function ImageModal({ images, index, title, onIndexChange }: ImageModalProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !isOpen) return;
    dialog.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
      dialog.close();
    };
  }, [isOpen]);

  // On the document, because focus can sit outside the dialog's buttons.
  useEffect(() => {
    if (index === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" && index < images.length - 1) onIndexChange(index + 1);
      if (e.key === "ArrowLeft" && index > 0) onIndexChange(index - 1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [index, images.length, onIndexChange]);

  return (
    <dialog
      ref={ref}
      aria-label={`${title}, images`}
      onClose={() => onIndexChange(null)}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-background text-foreground"
    >
      {index !== null && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between py-2 pl-6 pr-3">
            <p aria-live="polite" className="font-mono text-xs tabular-nums text-muted-foreground">
              {images.length > 1 && `${index + 1} / ${images.length}`}
              <span className="sr-only"> {images[index].alt}</span>
            </p>
            <div className="flex items-center gap-1">
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className={controlClass}
                    aria-label="Previous image"
                    aria-disabled={index === 0}
                    onClick={() => index > 0 && onIndexChange(index - 1)}
                  >
                    <ChevronLeft className="size-5" aria-hidden />
                  </button>
                  <button
                    type="button"
                    className={controlClass}
                    aria-label="Next image"
                    aria-disabled={index === images.length - 1}
                    onClick={() => index < images.length - 1 && onIndexChange(index + 1)}
                  >
                    <ChevronRight className="size-5" aria-hidden />
                  </button>
                </>
              )}
              <button
                type="button"
                className={controlClass}
                aria-label="Close"
                onClick={() => onIndexChange(null)}
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
          </div>
          <LargeImage
            key={images[index].src}
            src={images[index].src}
            alt={images[index].alt}
            onDismiss={() => onIndexChange(null)}
          />
        </div>
      )}
    </dialog>
  );
}

interface LargeImageProps {
  src: string;
  alt: string;
  onDismiss: () => void;
}

/** Shown at its own size, scaled down to fit. A click beside it closes the viewer. */
function LargeImage({ src, alt, onDismiss }: LargeImageProps) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onDismiss();
      }}
      className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-6 sm:px-6"
    >
      {status !== "ready" && (
        <p
          role="status"
          className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-muted-foreground"
        >
          {status === "error" ? "This image could not be loaded." : "Loading…"}
        </p>
      )}
      {status !== "error" && (
        // The original file at full resolution, so details stay readable.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
          className="max-h-full max-w-full object-contain"
        />
      )}
    </div>
  );
}
