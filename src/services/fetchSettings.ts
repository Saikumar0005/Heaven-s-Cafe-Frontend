import { sanityClient } from "./sanityClient";
import { queries } from "./queries";
import type { SiteBranding } from "./types";
import { USE_SANITY, wait } from "./config";

const fallback: SiteBranding = {
  siteTitle: "Heaven's Café",
  seoDescription:
    "Fresh pizza, juicy burgers, and crispy fries — made fresh every day at Heaven's Café.",
};

export const fetchSettings = async (): Promise<SiteBranding> => {
  if (!USE_SANITY) return wait(fallback);
  const doc = await sanityClient.fetch<SiteBranding | null>(queries.settings);
  return doc ?? fallback;
};
