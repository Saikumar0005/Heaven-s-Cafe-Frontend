import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/SectionHeading";
import { Timeline } from "@/components/about/Timeline";
import { AboutSkeleton } from "@/components/skeletons";
import { ErrorState } from "@/components/ErrorState";
import { useAbout } from "@/hooks/useCmsData";
import { img } from "@/services/imageUrl";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Heaven's Café" },
      { name: "description", content: "Our story, mission, and the people behind Heaven's Café kitchen." },
      { property: "og:title", content: "About Us — Heaven's Café" },
      { property: "og:description", content: "Our story, mission, and the people behind Heaven's Café kitchen." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { data: a, loading, error, refetch } = useAbout();

  return (
    <div className="mx-auto max-w-7xl px-6 pt-16 pb-24">
      <SectionHeading
        eyebrow="Our Story"
        title={<>Cooked with <span className="text-gradient">care</span> since 2012</>}
      />

      {loading ? (
        <AboutSkeleton />
      ) : error || !a ? (
        <div className="mt-14">
          <ErrorState
            title="Our story is unavailable"
            message="We couldn't load the About page from our kitchen. Please try again."
            onRetry={refetch}
          />
        </div>
      ) : (
        <>
          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src={img(a.ownerImage, { w: 900, h: 1100, fit: "crop" })}
                alt={a.ownerName}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-[2rem] object-cover shadow-soft"
              />
              <div className="absolute -bottom-6 left-6 right-6 rounded-2xl glass p-5 shadow-glow">
                <div className="text-xs uppercase tracking-widest text-primary">Owner & Chef</div>
                <div className="font-display text-xl text-secondary">{a.ownerName}</div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <p className="text-lg leading-relaxed text-secondary/80">{a.story}</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-card p-6 shadow-soft">
                  <div className="text-xs font-semibold uppercase tracking-widest text-primary">Mission</div>
                  <p className="mt-2 text-sm text-secondary/80">{a.mission}</p>
                </div>
                <div className="rounded-2xl bg-card p-6 shadow-soft">
                  <div className="text-xs font-semibold uppercase tracking-widest text-primary">Vision</div>
                  <p className="mt-2 text-sm text-secondary/80">{a.vision}</p>
                </div>
              </div>
            </motion.div>
          </div>

          <Timeline items={a.timeline} />
        </>
      )}
    </div>
  );
}
