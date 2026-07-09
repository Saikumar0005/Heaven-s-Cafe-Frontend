import { SectionHeading } from "@/components/SectionHeading";
import { ReviewCard } from "@/components/ReviewCard";
import { ReviewSkeleton } from "@/components/skeletons";
import { ErrorState } from "@/components/ErrorState";
import { useReviews } from "@/hooks/useCmsData";

export function ReviewsSection() {
  const { data, loading, error, refetch } = useReviews();
  return (
    <section className="bg-secondary py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Kind words"
          title={<span className="text-white">Loved by our guests</span>}
        />
        <div className="mt-14">
          {loading ? (
            <div className="grid gap-6 md:grid-cols-3">
              {[0, 1, 2].map((i) => <ReviewSkeleton key={i} />)}
            </div>
          ) : error ? (
            <ErrorState
              tone="dark"
              title="Reviews unavailable"
              message="We couldn't load guest reviews right now."
              onRetry={refetch}
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {data?.map((r, i) => <ReviewCard key={r._id} review={r} index={i} />)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
