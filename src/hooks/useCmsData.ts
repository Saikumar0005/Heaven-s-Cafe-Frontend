import { useCallback, useEffect, useRef, useState } from "react";
import {
  fetchAbout,
  fetchAddress,
  fetchCategories,
  fetchFeaturedProducts,
  fetchGallery,
  fetchHero,
  fetchPerks,
  fetchProducts,
  fetchReviews,
  fetchSettings,
} from "@/services";
import type {
  AboutContent,
  Category,
  GalleryImage,
  HeroContent,
  Perk,
  Product,
  Review,
  SiteBranding,
  SiteSettings,
} from "@/services/types";

type State<T> = {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
};

/**
 * In-memory cache shared across mounts so switching pages does not re-hit
 * Sanity for data that's already been loaded this session.
 */
const cache = new Map<string, unknown>();
const inflight = new Map<string, Promise<unknown>>();

function useAsync<T>(key: string, fetcher: () => Promise<T>): State<T> {
  const [data, setData] = useState<T | null>((cache.get(key) as T) ?? null);
  const [loading, setLoading] = useState(!cache.has(key));
  const [error, setError] = useState<Error | null>(null);
  const [tick, setTick] = useState(0);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const refetch = useCallback(() => {
    cache.delete(key);
    inflight.delete(key);
    setTick((t) => t + 1);
  }, [key]);

  useEffect(() => {
    let cancelled = false;

    if (cache.has(key) && tick === 0) {
      setData(cache.get(key) as T);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    let p = inflight.get(key) as Promise<T> | undefined;
    if (!p) {
      p = fetcherRef.current();
      inflight.set(key, p);
    }

    p.then((res) => {
      cache.set(key, res);
      inflight.delete(key);
      if (!cancelled) {
        setData(res);
        setLoading(false);
      }
    }).catch((err: Error) => {
      inflight.delete(key);
      if (!cancelled) {
        console.error(`[CMS fetch failed: ${key}]`, err);
        setError(err);
        setLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [key, tick]);

  return { data, loading, error, refetch };
}

export const useCategories = () => useAsync<Category[]>("categories", fetchCategories);
export const useProducts = () => useAsync<Product[]>("products", fetchProducts);
export const useFeaturedProducts = () => useAsync<Product[]>("products:featured", fetchFeaturedProducts);
export const useReviews = () => useAsync<Review[]>("reviews", fetchReviews);
export const useTestimonials = useReviews;
export const useGallery = () => useAsync<GalleryImage[]>("gallery", fetchGallery);
export const useAbout = () => useAsync<AboutContent>("about", fetchAbout);
export const useAddress = () => useAsync<SiteSettings>("address", fetchAddress);
export const useSiteSettings = useAddress;
export const useHero = () => useAsync<HeroContent>("hero", fetchHero);
export const useSettings = () => useAsync<SiteBranding>("settings", fetchSettings);
export const usePerks = () => useAsync<Perk[]>("perks", fetchPerks);
