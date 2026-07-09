import { SectionHeading } from "@/components/SectionHeading";
import { CategoryCard } from "@/components/CategoryCard";
import { TileSkeleton } from "@/components/skeletons";
import { ErrorState } from "@/components/ErrorState";
import { useCategories } from "@/hooks/useCmsData";

export function CategoriesSection() {
  const { data, loading, error, refetch } = useCategories();
  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="Menu"
        title={<>Explore our <span className="text-gradient">categories</span></>}
        subtitle="From wood-fired classics to handmade pasta, each corner of the menu is built around what's in season."
      />
      <div className="mt-14">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => <TileSkeleton key={i} />)}
          </div>
        ) : error ? (
          <ErrorState
            title="Categories unavailable"
            message="We couldn't load our menu categories. Please try again."
            onRetry={refetch}
          />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data?.map((c, i) => <CategoryCard key={c._id} category={c} index={i} />)}
          </div>
        )}
      </div>
    </section>
  );
}
