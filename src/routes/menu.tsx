import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { CategoryFilter } from "@/components/menu/CategoryFilter";
import { SearchInput } from "@/components/SearchInput";
import { CardSkeleton } from "@/components/skeletons";
import { ErrorState } from "@/components/ErrorState";
import { useCategories, useProducts } from "@/hooks/useCmsData";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Heaven's Café" },
      { name: "description", content: "Wood-fired pizza, juicy burgers, fried chicken buckets, rolls, momos, mojitos & hand-shaken milkshakes — freshly made at Heaven's Café, Nandikotkur." },
      { property: "og:title", content: "Menu — Heaven's Café" },
      { property: "og:description", content: "Pizza, Burgers, Fried Chicken, Rolls, Momos, Mojitos & Milkshakes — freshly made every day." },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const { data: products, loading, error, refetch } = useProducts();
  const { data: categories } = useCategories();
  const [cat, setCat] = useState<string>("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    if (!products) return [];
    const query = q.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat = cat === "All" || p.category === cat;
      const matchesQ =
        query === "" ||
        p.name.toLowerCase().includes(query) ||
        p.ingredients.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query);
      return matchesCat && matchesQ;
    });
  }, [products, cat, q]);

  const cats = ["All", ...(categories?.map((c) => c.name) ?? [])];

  return (
    <div className="pb-24 pt-16">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Menu"
          title={<>Freshly made, <span className="text-gradient">right here</span></>}
          subtitle="Every pizza hand-tossed, every burger stacked to order, every shake blended fresh."
        />
      </div>

      {/* Sticky filter + search bar */}
      <div className="sticky top-16 z-30 mt-10 border-y border-black/5 bg-background/85 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 md:flex-row md:items-center md:justify-between">
          <CategoryFilter categories={cats} active={cat} onChange={setCat} />
          <SearchInput value={q} onChange={setQ} placeholder="Search menu..." />
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl px-6">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : error ? (
          <ErrorState
            title="Menu unavailable"
            message="We couldn't load the menu from our kitchen. Please try again in a moment."
            onRetry={refetch}
          />
        ) : filtered.length === 0 ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-16 text-center text-muted-foreground"
          >
            No dishes matched your search.
          </motion.p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
          </div>
        )}
      </div>
    </div>
  );
}
