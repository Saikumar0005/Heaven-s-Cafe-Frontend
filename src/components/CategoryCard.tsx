import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi";
import { img } from "@/services/imageUrl";
import type { Category } from "@/services/types";

export function CategoryCard({ category, index = 0 }: { category: Category; index?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link
        to="/menu"
        className="group relative block aspect-[4/3] overflow-hidden rounded-3xl shadow-soft"
      >
        <img
          src={img(category.image, { w: 800, h: 600, fit: "crop" })}
          alt={category.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
          <h3 className="font-display text-2xl font-bold">{category.name}</h3>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-white/20 backdrop-blur transition-all group-hover:bg-primary">
            <HiArrowRight />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
