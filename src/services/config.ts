// Central switch + helpers shared by all fetchers.
// Toggle via VITE_USE_SANITY=false to force mock mode locally.
export const USE_SANITY =
  (import.meta.env.VITE_USE_SANITY ?? "true") !== "false";

// Simulate a small network delay so loading states are visible in mock mode.
export const wait = <T>(data: T, ms = 150): Promise<T> =>
  new Promise((r) => setTimeout(() => r(data), ms));
