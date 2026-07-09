import { sanityClient } from "./sanityClient";
import { mockReviews } from "./mockData";
import { queries } from "./queries";
import type { Review } from "./types";
import { USE_SANITY, wait } from "./config";

export const fetchReviews = (): Promise<Review[]> =>
  USE_SANITY ? sanityClient.fetch<Review[]>(queries.reviews) : wait(mockReviews);
