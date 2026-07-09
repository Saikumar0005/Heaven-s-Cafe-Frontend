import { sanityClient } from "./sanityClient";
import { queries } from "./queries";
import { mockCategories } from "./mockData";
import type { Category } from "./types";
import { USE_SANITY, wait } from "./config";

export const fetchCategories = (): Promise<Category[]> =>
  USE_SANITY ? sanityClient.fetch<Category[]>(queries.categories) : wait(mockCategories);
