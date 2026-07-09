import { motion } from "framer-motion";
import type { IconType } from "react-icons";

export function PerkCard({
  Icon,
  title,
  copy,
  index = 0,
}: {
  Icon: IconType;
  title: string;
  copy: string;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group rounded-3xl bg-card p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-glow"
    >
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-2xl text-primary transition-all group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon />
      </span>
      <h3 className="mt-6 font-display text-xl text-secondary">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{copy}</p>
    </motion.div>
  );
}
