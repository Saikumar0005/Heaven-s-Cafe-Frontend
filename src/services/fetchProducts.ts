import { sanityClient } from "./sanityClient";
import { queries } from "./queries";
import { mockProducts } from "./mockData";
import type { Product } from "./types";
import { USE_SANITY, wait } from "./config";

export const fetchProducts = (): Promise<Product[]> =>
  USE_SANITY ? sanityClient.fetch<Product[]>(queries.allProducts) : wait(mockProducts);

export const fetchFeaturedProducts = (): Promise<Product[]> =>
  USE_SANITY
    ? sanityClient.fetch<Product[]>(queries.featuredProducts)
    : wait(mockProducts.filter((p) => p.featured));

export const fetchProductBySlug = (slug: string): Promise<Product | null> =>
  USE_SANITY
    ? sanityClient.fetch<Product | null>(
        `*[_type == "product" && slug.current == $slug][0]`,
        { slug },
      )
    : wait(mockProducts.find((p) => p.slug === slug) ?? null);
