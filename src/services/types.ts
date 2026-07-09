// Central types for CMS content. Image fields accept either a URL string
// (for mock data) or a raw Sanity image asset (resolved via urlFor / img()).

export type ImageSource = unknown;

export type Category = {
  _id: string;
  name: string;
  slug?: string;
  image?: ImageSource;
};

export type Product = {
  _id: string;
  name: string;
  slug?: string;
  ingredients: string;
  description?: string;
  price: number;
  rating?: number;
  image: ImageSource;
  category: string;
  featured?: boolean;
};

export type Review = {
  _id: string;
  name: string;
  review: string;
  avatar: ImageSource;
  rating: number;
};

export type GalleryImage = {
  _id: string;
  image: ImageSource;
  caption?: string;
};

export type TimelineItem = {
  year: string;
  title: string;
  description: string;
};

export type AboutContent = {
  story: string;
  mission: string;
  vision: string;
  ownerName: string;
  ownerImage: ImageSource;
  timeline: TimelineItem[];
};

export type OpeningHour = { day: string; hours: string };

export type SiteSettings = {
  address: string;
  addressLines?: string[];
  phone: string;
  email: string;
  openingHours: OpeningHour[];
  mapEmbed: string;
  mapUrl?: string;
  social: { instagram: string; facebook: string; twitter: string };
};

export type HeroCta = { label: string; href: string };
export type HeroContent = {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
  image?: ImageSource;
};

export type NavLink = { label: string; href: string };
export type SiteBranding = {
  siteTitle?: string;
  seoDescription?: string;
  primaryColor?: string;
  secondaryColor?: string;
  logo?: ImageSource;
  navLinks?: NavLink[];
  footerLinks?: NavLink[];
};

export type Perk = {
  _id: string;
  title: string;
  copy: string;
  icon?: string;
};
