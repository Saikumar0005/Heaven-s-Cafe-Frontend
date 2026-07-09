import { sanityClient } from "./sanityClient";
import { queries } from "./queries";
import { mockAbout } from "./mockData";
import type { AboutContent } from "./types";
import { USE_SANITY, wait } from "./config";

export const fetchAbout = (): Promise<AboutContent> =>
  USE_SANITY ? sanityClient.fetch<AboutContent>(queries.aboutPage) : wait(mockAbout);
