import { sanityClient } from "./sanityClient";
import { queries } from "./queries";
import { mockSiteSettings } from "./mockData";
import type { SiteSettings } from "./types";
import { USE_SANITY, wait } from "./config";

// "Address" content — store address, hours, phone, email, map, socials.
export const fetchAddress = async (): Promise<SiteSettings> => {
  if (!USE_SANITY) return wait(mockSiteSettings);

  const doc = await sanityClient.fetch<Partial<SiteSettings> | null>(queries.siteSettings);

  return {
    ...mockSiteSettings,
    ...doc,
    addressLines: doc?.addressLines ?? mockSiteSettings.addressLines,
    openingHours: doc?.openingHours ?? mockSiteSettings.openingHours,
    social: {
      ...mockSiteSettings.social,
      ...doc?.social,
    },
  };
};
