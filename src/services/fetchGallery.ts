import { sanityClient } from "./sanityClient";
import { queries } from "./queries";
import { mockGallery } from "./mockData";
import type { GalleryImage } from "./types";
import { USE_SANITY, wait } from "./config";

export const fetchGallery = (): Promise<GalleryImage[]> =>
  USE_SANITY ? sanityClient.fetch<GalleryImage[]>(queries.gallery) : wait(mockGallery);
