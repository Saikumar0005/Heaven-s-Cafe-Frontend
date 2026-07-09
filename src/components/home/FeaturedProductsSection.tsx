import { Link } from "@tanstack/react-router";
import { HiArrowRight } from "react-icons/hi";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/ProductCard";
import { CardSkeleton } from "@/components/skeletons";
import { ErrorState } from "@/components/ErrorState";
import { useFeaturedProducts } from "@/hooks/useCmsData";

export function FeaturedProductsSection() {
  const { data, loading, error, refetch } = useFeaturedProducts();
  return (
    <section className="bg-muted/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Signatures"
          title={<>Chef's <span className="text-gradient">favorites</span> this week</>}
        />
        <div className="mt-14">
          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}
            </div>
          ) : error ? (
            <ErrorState
              title="Signatures unavailable"
              message="We couldn't reach the kitchen for tonight's specials. Please try again."
              onRetry={refetch}
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {data?.map((p, i) => <ProductCard key={p._id} product={p} index={i} />)}
            </div>
          )}
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-3.5 font-medium text-white transition-all hover:bg-primary hover:shadow-glow"
          >
            See full menu <HiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
