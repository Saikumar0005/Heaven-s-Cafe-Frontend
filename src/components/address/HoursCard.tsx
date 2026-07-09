import { motion } from "framer-motion";
import { HiOutlineClock } from "react-icons/hi";
import type { OpeningHour } from "@/services/types";

export function HoursCard({ hours }: { hours: OpeningHour[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl bg-card p-8 shadow-soft"
    >
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/20 text-xl text-secondary">
          <HiOutlineClock />
        </span>
        <h3 className="font-display text-2xl text-secondary">Opening Hours</h3>
      </div>
      <ul className="mt-6 space-y-4">
        {hours.map((h) => (
          <li
            key={h.day}
            className="flex items-center justify-between border-b border-border pb-3 last:border-0"
          >
            <span className="font-medium text-secondary">{h.day}</span>
            <span className="text-muted-foreground">{h.hours}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
