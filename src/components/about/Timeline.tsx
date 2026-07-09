import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import type { TimelineItem } from "@/services/types";

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="mt-24">
      <SectionHeading
        eyebrow="Journey"
        title={<>Milestones along the <span className="text-gradient">way</span></>}
      />
      <div className="relative mt-14">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-border md:left-1/2" />
        <ul className="space-y-10">
          {items.map((t, i) => {
            const left = i % 2 === 0;
            return (
              <motion.li
                key={t.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="relative pl-12 md:grid md:grid-cols-2 md:gap-10 md:pl-0"
              >
                <span className="absolute left-2 top-2 h-4 w-4 -translate-x-1/2 rounded-full bg-primary ring-4 ring-background md:left-1/2" />
                <div className={left ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}>
                  <div className="font-display text-3xl text-primary">{t.year}</div>
                  <h4 className="mt-1 font-display text-xl text-secondary">{t.title}</h4>
                  <p className="mt-2 text-sm text-muted-foreground">{t.description}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
