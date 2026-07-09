import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { HiArrowRight, HiSparkles } from "react-icons/hi";
import heroFallback from "@/assets/hero.jpg";
import { useHero } from "@/hooks/useCmsData";
import { img } from "@/services/imageUrl";

export function HeroSection() {
  const { data } = useHero();

  const bg = data?.image ? img(data.image, { w: 1920, h: 1080, fit: "crop" }) : heroFallback;
  const eyebrow = data?.eyebrow ?? "Fall menu is here";
  const title = data?.title ?? "A table set for";
  const highlight = data?.highlight ?? "every appetite.";
  const subtitle =
    data?.subtitle ??
    "Seasonal Italian plates, wood-fired pizza, and a wine list built for lingering nights.";
  const primary = data?.primaryCta ?? { label: "Explore Menu", href: "/menu" };
  const secondary = data?.secondaryCta ?? { label: "Find Us", href: "/address" };

  return (
    <section className="relative -mt-[72px] min-h-[100vh] overflow-hidden">
      <img
        src={bg}
        alt=""
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 pt-24 text-center text-white">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur"
        >
          <HiSparkles className="text-accent" /> {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="mt-6 font-display text-5xl font-bold leading-[1.05] sm:text-7xl md:text-8xl"
        >
          {title}<br />
          <span className="italic text-accent">{highlight}</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="mt-6 max-w-xl text-lg text-white/85"
        >
          {subtitle}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <Link
            to={primary.href}
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-medium text-primary-foreground shadow-glow transition-all hover:-translate-y-0.5"
          >
            {primary.label} <HiArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to={secondary.href}
            className="inline-flex items-center gap-2 rounded-full glass px-7 py-3.5 font-medium text-white transition-all hover:bg-white/20"
          >
            {secondary.label}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
