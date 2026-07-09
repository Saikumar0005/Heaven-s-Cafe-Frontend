// Reusable skeleton primitives for loading states.

export function CardSkeleton() {
  return (
    <div className="animate-pulse overflow-hidden rounded-3xl bg-card shadow-soft">
      <div className="aspect-[4/3] w-full bg-muted" />
      <div className="space-y-3 p-5">
        <div className="h-4 w-3/4 rounded bg-muted" />
        <div className="h-3 w-full rounded bg-muted" />
        <div className="h-9 w-full rounded-full bg-muted" />
      </div>
    </div>
  );
}

export function TileSkeleton() {
  return <div className="aspect-[4/3] animate-pulse rounded-3xl bg-muted" />;
}

export function ReviewSkeleton() {
  return (
    <div className="glass-dark animate-pulse rounded-3xl p-8">
      <div className="h-3 w-24 rounded bg-white/20" />
      <div className="mt-4 space-y-2">
        <div className="h-3 w-full rounded bg-white/15" />
        <div className="h-3 w-5/6 rounded bg-white/15" />
      </div>
      <div className="mt-6 flex items-center gap-3">
        <div className="h-12 w-12 rounded-full bg-white/20" />
        <div className="space-y-2">
          <div className="h-3 w-24 rounded bg-white/20" />
          <div className="h-2 w-16 rounded bg-white/15" />
        </div>
      </div>
    </div>
  );
}

export function LineSkeleton({ className = "h-3 w-full" }: { className?: string }) {
  return <div className={`animate-pulse rounded bg-muted ${className}`} />;
}

export function AboutSkeleton() {
  return (
    <div className="mt-14 grid animate-pulse gap-10 lg:grid-cols-[1fr_1.2fr]">
      <div className="aspect-[4/5] rounded-[2rem] bg-muted" />
      <div className="space-y-4">
        <div className="h-4 w-full rounded bg-muted" />
        <div className="h-4 w-11/12 rounded bg-muted" />
        <div className="h-4 w-4/5 rounded bg-muted" />
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="h-28 rounded-2xl bg-muted" />
          <div className="h-28 rounded-2xl bg-muted" />
        </div>
      </div>
    </div>
  );
}

export function AddressSkeleton() {
  return (
    <>
      <div className="mt-14 grid animate-pulse gap-6 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-40 rounded-3xl bg-muted" />
        ))}
      </div>
      <div className="mt-10 grid animate-pulse gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="h-80 rounded-3xl bg-muted" />
        <div className="h-80 rounded-3xl bg-muted" />
      </div>
    </>
  );
}

export function GallerySkeleton() {
  const heights = [420, 260, 340, 300, 380, 240, 460, 280, 360];
  return (
    <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [column-fill:_balance]">
      {heights.map((h, i) => (
        <div
          key={i}
          className="mb-5 animate-pulse rounded-3xl bg-muted break-inside-avoid"
          style={{ height: h }}
        />
      ))}
    </div>
  );
}
