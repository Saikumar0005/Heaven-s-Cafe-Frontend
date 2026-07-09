// Placeholder data. Swap for real Sanity content by flipping USE_SANITY in `config.ts`.
import type {
  AboutContent,
  Category,
  GalleryImage,
  Product,
  Review,
  SiteSettings,
} from "./types";

/** Local premium food photography, generated per dish. */
const img = (slug: string) => {
  try {
    return new URL(`../assets/menu/${slug}.jpg`, import.meta.url).href;
  } catch {
    // Cloudflare Workers SSR: `import.meta.url` may not resolve — mocks
    // aren't rendered in production anyway, so fall back to a safe path.
    return `/assets/menu/${slug}.jpg`;
  }
};

const stock = (id: string, w = 800, h = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=80`;

export const mockCategories: Category[] = [
  { _id: "c-pizza", name: "Pizza" },
  { _id: "c-burger", name: "Burger" },
  { _id: "c-fried-chicken", name: "Fried Chicken" },
  { _id: "c-sandwich", name: "Sandwich" },
  { _id: "c-rolls", name: "Rolls" },
  { _id: "c-fries", name: "Fries" },
  { _id: "c-momos", name: "Momos" },
  { _id: "c-mojitos", name: "Mojitos" },
  { _id: "c-milkshakes", name: "Milkshakes" },
];

type Item = Omit<Product, "_id" | "image"> & { slug: string };
const items: Item[] = [
  // Pizza
  { slug: "onion-tomato-pizza",    name: "Onion Tomato",          category: "Pizza",         price: 100, ingredients: "Onion, Tomato, Mozzarella Cheese" },
  { slug: "golden-corn-pizza",     name: "Golden Corn",           category: "Pizza",         price: 130, ingredients: "Golden Corn, Mozzarella Cheese, Herbs" },
  { slug: "baby-corn-pizza",       name: "Baby Corn",             category: "Pizza",         price: 160, ingredients: "Baby Corn, Cheese, Herbs" },
  { slug: "mushroom-magic-pizza",  name: "Mushroom Magic",        category: "Pizza",         price: 170, ingredients: "Mushroom, Onion, Cheese" },
  { slug: "paneer-paradise-pizza", name: "Paneer Paradise",       category: "Pizza",         price: 190, ingredients: "Paneer, Capsicum, Onion, Cheese", featured: true },
  { slug: "supreme-veg-pizza",     name: "Supreme Veg",           category: "Pizza",         price: 200, ingredients: "Capsicum, Onion, Tomato, Corn, Olives, Cheese", featured: true },
  { slug: "loaded-veg-pizza",      name: "Loaded Veg",            category: "Pizza",         price: 220, ingredients: "Capsicum, Onion, Tomato, Corn, Mushroom, Paneer, Cheese" },
  { slug: "chicken-tikka-pizza",   name: "Chicken Tikka Pizza",   category: "Pizza",         price: 200, ingredients: "Chicken Tikka, Onion, Cheese", featured: true },
  { slug: "chicken-deluxe-pizza",  name: "Chicken Deluxe",        category: "Pizza",         price: 220, ingredients: "Chicken, Capsicum, Onion, Cheese" },
  { slug: "double-chicken-pizza",  name: "Double Chicken",        category: "Pizza",         price: 230, ingredients: "Double Chicken, Cheese" },

  // Burger
  { slug: "veg-burger",     name: "Veg Burger",     category: "Burger", price: 100, ingredients: "Veg Patty, Lettuce, Tomato, Cheese" },
  { slug: "chicken-burger", name: "Chicken Burger", category: "Burger", price: 120, ingredients: "Chicken Patty, Lettuce, Cheese", featured: true },

  // Fried Chicken
  { slug: "fried-chicken-2pc",       name: "Fried Chicken 2pc",       category: "Fried Chicken", price: 120, ingredients: "Crispy Chicken" },
  { slug: "chicken-bucket-half",     name: "Chicken Bucket Half",     category: "Fried Chicken", price: 250, ingredients: "Fried Chicken Pieces" },
  { slug: "chicken-bucket-full",     name: "Chicken Bucket Full",     category: "Fried Chicken", price: 480, ingredients: "Mixed Chicken Pieces", featured: true },
  { slug: "chicken-strips-small",    name: "Chicken Strips Small",    category: "Fried Chicken", price: 150, ingredients: "Chicken Breast Strips" },
  { slug: "chicken-strips-large",    name: "Chicken Strips Large",    category: "Fried Chicken", price: 260, ingredients: "Chicken Breast Strips" },
  { slug: "chicken-popcorn-small",   name: "Chicken Popcorn Small",   category: "Fried Chicken", price: 120, ingredients: "Popcorn Chicken" },
  { slug: "chicken-popcorn-large",   name: "Chicken Popcorn Large",   category: "Fried Chicken", price: 200, ingredients: "Popcorn Chicken" },
  { slug: "chicken-nuggets-8pc",     name: "Chicken Nuggets 8pc",     category: "Fried Chicken", price: 140, ingredients: "Chicken Nuggets" },

  // Sandwich
  { slug: "paneer-sandwich",  name: "Paneer Sandwich",  category: "Sandwich", price: 100, ingredients: "Paneer, Cheese, Vegetables" },
  { slug: "chicken-sandwich", name: "Chicken Sandwich", category: "Sandwich", price: 120, ingredients: "Chicken, Cheese, Lettuce" },

  // Rolls
  { slug: "paneer-roll",  name: "Paneer Roll",  category: "Rolls", price: 130, ingredients: "Paneer, Onion, Sauce" },
  { slug: "chicken-roll", name: "Chicken Roll", category: "Rolls", price: 140, ingredients: "Chicken, Onion, Sauce" },

  // Fries
  { slug: "french-fries-regular", name: "French Fries Regular", category: "Fries", price: 90,  ingredients: "Premium Potato Fries", featured: true },
  { slug: "french-fries-jumbo",   name: "French Fries Jumbo",   category: "Fries", price: 120, ingredients: "Premium Potato Fries" },
  { slug: "potato-smiles",        name: "Potato Smiles (6pc)",  category: "Fries", price: 60,  ingredients: "Potato Smiles" },
  { slug: "veg-fingers",          name: "Veg Fingers (6pc)",    category: "Fries", price: 120, ingredients: "Mixed Vegetable Fingers" },

  // Momos
  { slug: "veg-momos",     name: "Veg Momos",     category: "Momos", price: 130, ingredients: "Vegetables, Cabbage, Carrot" },
  { slug: "chicken-momos", name: "Chicken Momos", category: "Momos", price: 140, ingredients: "Chicken Filling" },

  // Mojitos
  { slug: "blue-curacao-mojito", name: "Blue Curacao Mojito", category: "Mojitos", price: 80, ingredients: "Blue Curacao Syrup, Mint, Lemon, Soda" },
  { slug: "lime-mint-mojito",    name: "Lime & Mint Mojito",  category: "Mojitos", price: 80, ingredients: "Fresh Lime, Mint, Soda" },

  // Milkshakes
  { slug: "cold-coffee",        name: "Cold Coffee",        category: "Milkshakes", price: 90,  ingredients: "Coffee, Milk, Ice Cream" },
  { slug: "oreo-shake",         name: "Oreo Shake",         category: "Milkshakes", price: 100, ingredients: "Oreo Cookies, Milk, Ice Cream", featured: true },
  { slug: "butterscotch-shake", name: "Butterscotch Shake", category: "Milkshakes", price: 100, ingredients: "Butterscotch Syrup, Milk" },
  { slug: "strawberry-shake",   name: "Strawberry Shake",   category: "Milkshakes", price: 100, ingredients: "Fresh Strawberry, Milk" },
  { slug: "mango-shake",        name: "Mango Shake",        category: "Milkshakes", price: 100, ingredients: "Fresh Mango, Milk" },
  { slug: "chocolate-shake",    name: "Chocolate Shake",    category: "Milkshakes", price: 100, ingredients: "Chocolate Syrup, Milk" },
  { slug: "kitkat-shake",       name: "KitKat Shake",       category: "Milkshakes", price: 110, ingredients: "KitKat, Chocolate, Milk" },
];

export const mockProducts: Product[] = items.map((it, i) => ({
  _id: `p-${i + 1}`,
  slug: it.slug,
  name: it.name,
  category: it.category,
  price: it.price,
  ingredients: it.ingredients,
  image: img(it.slug),
  featured: it.featured,
}));

export const mockReviews: Review[] = [
  { _id: "r1", name: "Amelia Chen",  review: "Every dish felt like a special occasion. The paneer paradise is unforgettable.", avatar: stock("1494790108377-be9c29b29330", 200, 200), rating: 5 },
  { _id: "r2", name: "Marcus Reid",  review: "Warm service, thoughtful plating, and flavors that keep pulling you back.",       avatar: stock("1500648767791-00dcc994a43e", 200, 200), rating: 5 },
  { _id: "r3", name: "Priya Kapoor", review: "Cozy corner café with generous portions. The chicken bucket is our weekly ritual.", avatar: stock("1438761681033-6461ffad8d80", 200, 200), rating: 5 },
];

export const mockGallery: GalleryImage[] = [
  { _id: "g1", image: stock("1414235077428-338989a2e8c0", 800, 1100) },
  { _id: "g2", image: stock("1517248135467-4c7edcad34c4", 800, 600) },
  { _id: "g3", image: stock("1552566626-52f8b828add9", 800, 900) },
  { _id: "g4", image: stock("1559339352-11d035aa65de", 800, 700) },
  { _id: "g5", image: stock("1466978913421-dad2ebd01d17", 800, 1000) },
  { _id: "g6", image: stock("1476224203421-9ac39bcb3327", 800, 800) },
  { _id: "g7", image: stock("1544025162-d76694265947", 800, 1200) },
  { _id: "g8", image: stock("1555396273-367ea4eb4db5", 800, 600) },
  { _id: "g9", image: stock("1519690889869-e705e59f72e1", 800, 900) },
  { _id: "g10", image: stock("1560717845-968823efbee1", 800, 750) },
];

export const mockAbout: AboutContent = {
  story:
    "Heaven's Café began as a small neighborhood kitchen in Nandikotkur, dreaming of the kind of pizza, burgers and shakes families cross town for. Today we still cook every plate to order, still hand-toss every base, and still greet every guest by name.",
  mission:
    "To serve honest, made-to-order comfort food — from wood-fired pizzas to hand-shaken milkshakes — at prices every family can enjoy.",
  vision:
    "A warm neighborhood café where every craving finds its match, and every visit feels like coming home.",
  ownerName: "The Heaven's Café Family",
  ownerImage: stock("1583394293214-28ded15ee548", 800, 900),
  timeline: [
    { year: "Day 1",  title: "The first oven",       description: "One pizza oven, one fryer, and a dream." },
    { year: "Year 1", title: "The regulars arrive",  description: "Families start calling us their weekend ritual." },
    { year: "Year 2", title: "The full menu",        description: "Burgers, rolls, momos, mojitos and milkshakes join the family." },
    { year: "Today",  title: "Still cooking to order", description: "Every plate, every shake — made fresh, made for you." },
  ],
};

export const mockSiteSettings: SiteSettings = {
  address: "Near Sri Chaitanya High School, Sri Rama Theater Road, Nandikotkur, Andhra Pradesh – 518401",
  addressLines: [
    "Heaven's Café",
    "Near Sri Chaitanya High School",
    "Sri Rama Theater Road",
    "Nandikotkur",
    "Andhra Pradesh – 518401",
  ],
  phone: "+91 00000 00000",
  email: "hello@heavenscafe.in",
  openingHours: [
    { day: "Monday – Thursday", hours: "11:00 AM – 10:30 PM" },
    { day: "Friday – Saturday", hours: "11:00 AM – 11:30 PM" },
    { day: "Sunday",            hours: "11:00 AM – 10:30 PM" },
  ],
  mapEmbed:
    "https://www.google.com/maps?q=Nandikotkur,+Andhra+Pradesh+518401&output=embed",
  social: { instagram: "#", facebook: "#", twitter: "#" },
};
