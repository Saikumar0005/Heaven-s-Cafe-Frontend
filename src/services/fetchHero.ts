import { sanityClient } from "./sanityClient";
import { queries } from "./queries";
import type { HeroContent } from "./types";
import { USE_SANITY, wait } from "./config";

const fallback: HeroContent = {
  eyebrow: "Fall menu is here",
  title: "A table set for",
  highlight: "every appetite.",
  subtitle:
    "Seasonal Italian plates, wood-fired pizza, and a wine list built for lingering nights.",
  primaryCta: { label: "Explore Menu", href: "/menu" },
  secondaryCta: { label: "Find Us", href: "/address" },
};

export const fetchHero = async (): Promise<HeroContent> => {
  if (!USE_SANITY) return wait(fallback);
  const doc = await sanityClient.fetch<HeroContent | null>(queries.hero);
  return doc ?? fallback;
};
