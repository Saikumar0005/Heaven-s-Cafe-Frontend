// Public API surface. Components should import from here (or via hooks).
import { fetchProducts, fetchFeaturedProducts, fetchProductBySlug } from "./fetchProducts";
import { fetchCategories } from "./fetchCategories";
import { fetchGallery } from "./fetchGallery";
import { fetchAbout } from "./fetchAbout";
import { fetchAddress } from "./fetchAddress";
import { fetchReviews } from "./fetchReviews";
import { fetchHero } from "./fetchHero";
import { fetchSettings } from "./fetchSettings";
import { fetchPerks } from "./fetchPerks";

export const api = {
  getCategories: fetchCategories,
  getAllProducts: fetchProducts,
  getFeaturedProducts: fetchFeaturedProducts,
  getProductBySlug: fetchProductBySlug,
  getReviews: fetchReviews,
  getGallery: fetchGallery,
  getAbout: fetchAbout,
  getSiteSettings: fetchAddress,
  getHero: fetchHero,
  getSettings: fetchSettings,
  getPerks: fetchPerks,
};

export type Api = typeof api;
