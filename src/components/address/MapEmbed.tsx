import { motion } from "framer-motion";

export function MapEmbed({ src, title = "Location map" }: { src: string; title?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="overflow-hidden rounded-3xl shadow-soft"
    >
      <iframe
        title={title}
        src={src}
        loading="lazy"
        className="h-full min-h-[380px] w-full border-0"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </motion.div>
  );
}
