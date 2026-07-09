export * from "./types";
export { api } from "./api";
export { sanityClient } from "./sanityClient";
export { urlFor, img } from "./imageUrl";
export { queries } from "./queries";
export { USE_SANITY } from "./config";

// Per-entity fetchers (use these directly when you don't need the `api` object).
export { fetchProducts, fetchFeaturedProducts, fetchProductBySlug } from "./fetchProducts";
export { fetchCategories } from "./fetchCategories";
export { fetchGallery } from "./fetchGallery";
export { fetchAbout } from "./fetchAbout";
export { fetchAddress } from "./fetchAddress";
export { fetchReviews } from "./fetchReviews";
export { fetchHero } from "./fetchHero";
export { fetchSettings } from "./fetchSettings";
export { fetchPerks } from "./fetchPerks";
