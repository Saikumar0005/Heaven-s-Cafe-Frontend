import { motion } from "framer-motion";
import { img } from "@/services/imageUrl";
import type { Review } from "@/services/types";

export function ReviewCard({ review, index = 0 }: { review: Review; index?: number }) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-dark rounded-3xl p-8"
    >
      <div className="text-accent">{"★".repeat(review.rating)}</div>
      <p className="mt-4 leading-relaxed text-white/85">"{review.review}"</p>
      <footer className="mt-6 flex items-center gap-3">
        <img
          src={img(review.avatar, { w: 120, h: 120, fit: "crop" })}
          alt={review.name}
          loading="lazy"
          className="h-12 w-12 rounded-full object-cover ring-2 ring-accent/50"
        />
        <div>
          <div className="font-semibold">{review.name}</div>
          <div className="text-xs text-white/60">Verified diner</div>
        </div>
      </footer>
    </motion.blockquote>
  );
}
