import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { Dialog } from "./ui";

export function ImageGallery({
  images,
  name,
}: {
  images: { src: string; alt: string }[];
  name: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    if (active === null) return;
    const keyboard = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") setActive((value) => ((value ?? 0) + 1) % images.length);
      if (event.key === "ArrowLeft")
        setActive((value) => ((value ?? 0) - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", keyboard);
    return () => window.removeEventListener("keydown", keyboard);
  }, [active, images.length]);
  return (
    <>
      <div className={`image-gallery gallery-count-${Math.min(images.length, 3)}`}>
        {images.slice(0, 3).map((image, index) => (
          <button
            className={`gallery-tile gallery-tile-${index}`}
            onClick={() => setActive(index)}
            key={image.src}
            aria-label={`View ${name} photo ${index + 1} fullscreen`}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
            <span className="gallery-expand">
              <Expand size={18} />
              {index === 0 && <span>Explore the gallery</span>}
            </span>
          </button>
        ))}
      </div>
      {active !== null && (
        <Dialog
          className="gallery-dialog"
          title={`${name} photo gallery`}
          onClose={() => setActive(null)}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={active}
              src={images[active].src}
              alt={images[active].alt}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            />
          </AnimatePresence>
          <div className="gallery-controls">
            <button
              className="icon-button"
              disabled={images.length < 2}
              onClick={() => setActive((active - 1 + images.length) % images.length)}
              aria-label="Previous photo"
            >
              <ChevronLeft size={24} />
            </button>
            <span>
              {active + 1} / {images.length}
              <small>{images[active].alt}</small>
            </span>
            <button
              className="icon-button"
              disabled={images.length < 2}
              onClick={() => setActive((active + 1) % images.length)}
              aria-label="Next photo"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </Dialog>
      )}
    </>
  );
}
