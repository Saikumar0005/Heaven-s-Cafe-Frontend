import type { ReactNode } from "react";
import type { IconType } from "react-icons";
import { motion } from "framer-motion";

export function InfoCard({
  Icon,
  title,
  value,
  index = 0,
}: {
  Icon: IconType;
  title: string;
  value: ReactNode;
  index?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="rounded-3xl bg-card p-8 shadow-soft"
    >
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-xl text-primary">
        <Icon />
      </span>
      <div className="mt-5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {title}
      </div>
      <div className="mt-1 font-display text-lg text-secondary">{value}</div>
    </motion.div>
  );
}
