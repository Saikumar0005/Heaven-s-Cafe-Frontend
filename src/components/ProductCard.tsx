import { motion } from "framer-motion";
import { img } from "@/services/imageUrl";
import type { Product } from "@/services/types";

/**
 * Premium menu card — image on top, category badge, dish name (serif),
 * ingredients (sans-serif gray), and price in brand color. No cart/rating.
 */
export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: Math.min(index, 8) * 0.04 }}
      className="group flex flex-col overflow-hidden rounded-3xl bg-card/90 shadow-soft ring-1 ring-black/5 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-t-3xl">
        <img
          src={img(product.image, { w: 800, h: 600, fit: "crop" })}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-secondary shadow-sm backdrop-blur">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <h3 className="font-display text-2xl font-bold leading-tight text-secondary">
          {product.name}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {product.ingredients}
        </p>
        <div className="mt-3 flex items-end justify-between">
          <span className="font-display text-2xl font-bold text-primary">
            ₹{product.price}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
