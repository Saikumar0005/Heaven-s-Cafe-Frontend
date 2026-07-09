import { motion } from "framer-motion";
import { img } from "@/services/imageUrl";
import type { GalleryImage } from "@/services/types";

export function MasonryGallery({
  images,
  onOpen,
}: {
  images: GalleryImage[];
  onOpen: (index: number) => void;
}) {
  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [column-fill:_balance]">
      {images.map((item, i) => (
        <motion.button
          key={item._id}
          onClick={() => onOpen(i)}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
          className="group relative mb-5 block w-full overflow-hidden rounded-3xl shadow-soft break-inside-avoid"
        >
          <img
            src={img(item.image, { w: 900 })}
            alt={item.caption ?? "Gallery image"}
            loading="lazy"
            className="w-full transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-secondary/0 transition-colors group-hover:bg-secondary/30" />
        </motion.button>
      ))}
    </div>
  );
}
