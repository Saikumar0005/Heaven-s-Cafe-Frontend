import { motion } from "framer-motion";

export function CategoryFilter({
  categories,
  active,
  onChange,
}: {
  categories: string[];
  active: string;
  onChange: (c: string) => void;
}) {
  return (
    <div className="-mx-2 flex flex-nowrap gap-2 overflow-x-auto px-2 py-1 scrollbar-none md:flex-wrap md:overflow-visible">
      {categories.map((c) => {
        const isActive = active === c;
        return (
          <motion.button
            key={c}
            onClick={() => onChange(c)}
            whileTap={{ scale: 0.96 }}
            className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
              isActive
                ? "bg-primary text-primary-foreground shadow-glow"
                : "bg-white text-secondary ring-1 ring-black/5 hover:bg-primary/5 hover:ring-primary/30"
            }`}
          >
            {c}
          </motion.button>
        );
      })}
    </div>
  );
}
