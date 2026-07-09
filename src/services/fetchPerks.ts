import { sanityClient } from "./sanityClient";
import { queries } from "./queries";
import type { Perk } from "./types";
import { USE_SANITY, wait } from "./config";

const fallback: Perk[] = [
  { _id: "p1", title: "Seasonal & Local", copy: "Sourced weekly from farms within 100 miles of our kitchen.", icon: "leaf" },
  { _id: "p2", title: "Wood-Fired Craft", copy: "Our oven runs at 900°F for a proper Neapolitan char.", icon: "fire" },
  { _id: "p3", title: "Made with Care", copy: "Every plate is finished by hand, one guest at a time.", icon: "heart" },
  { _id: "p4", title: "Award-Winning", copy: "Recognized in the Michelin Guide's Bib Gourmand.", icon: "award" },
];

export const fetchPerks = async (): Promise<Perk[]> => {
  if (!USE_SANITY) return wait(fallback);
  const docs = await sanityClient.fetch<Perk[] | null>(queries.perks);
  return docs && docs.length ? docs : fallback;
};
