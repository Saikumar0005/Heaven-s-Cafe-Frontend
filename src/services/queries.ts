// GROQ queries for Sanity CMS. Image fields return raw asset refs so the
// frontend can transform them via `urlFor` / `img()`.
export const queries = {
  settings: `*[_type == "siteSettings"][0]{
    siteTitle, seoDescription, primaryColor, secondaryColor, logo,
    navLinks[]{ label, href },
    footerLinks[]{ label, href }
  }`,
  siteSettings: `*[_type == "siteSettings"][0]{
    address, addressLines, phone, email, openingHours, mapEmbed, mapUrl,
    social{ instagram, facebook, twitter }
  }`,
  hero: `*[_type == "hero"][0]{
    eyebrow, title, highlight, subtitle,
    primaryCta{ label, href },
    secondaryCta{ label, href },
    image
  }`,
  categories: `*[_type == "category"] | order(order asc){
    _id, name, "slug": slug.current, image
  }`,
  featuredProducts: `*[_type == "product" && featured == true]{
    _id, name, "slug": slug.current, ingredients, description, price, rating,
    image, "category": category->name
  }`,
  allProducts: `*[_type == "product"] | order(category->order asc, name asc){
    _id, name, "slug": slug.current, ingredients, description, price, rating,
    image, "category": category->name
  }`,
  productBySlug: `*[_type == "product" && slug.current == $slug][0]{
    _id, name, "slug": slug.current, ingredients, description, price, rating,
    image, "category": category->name
  }`,
  aboutPage: `*[_type == "about"][0]{
    story, mission, vision, ownerName, "ownerImage": ownerImage,
    timeline[]{ year, title, description }
  }`,
  gallery: `*[_type == "galleryImage"] | order(order asc){
    _id, image, caption
  }`,
  reviews: `*[_type == "review"] | order(_createdAt desc){
    _id, name, review, avatar, rating
  }`,
  perks: `*[_type == "perk"] | order(order asc){
    _id, title, copy, icon
  }`,
};
