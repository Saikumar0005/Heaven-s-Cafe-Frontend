import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SectionHeading } from "@/components/SectionHeading";
import { MasonryGallery } from "@/components/gallery/MasonryGallery";
import { Lightbox } from "@/components/gallery/Lightbox";
import { GallerySkeleton } from "@/components/skeletons";
import { ErrorState } from "@/components/ErrorState";
import { useGallery } from "@/hooks/useCmsData";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Heaven's Café" },
      { name: "description", content: "A look inside our kitchen, dining room, and seasonal plates." },
      { property: "og:title", content: "Gallery — Heaven's Café" },
      { property: "og:description", content: "A look inside our kitchen, dining room, and seasonal plates." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const { data: images, loading, error, refetch } = useGallery();
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="mx-auto max-w-7xl px-6 pt-16 pb-24">
      <SectionHeading
        eyebrow="Gallery"
        title={<>Inside the <span className="text-gradient">kitchen</span></>}
        subtitle="Moments from the pass, the dining room, and the wood-fired oven."
      />

      <div className="mt-14">
        {loading ? (
          <GallerySkeleton />
        ) : error ? (
          <ErrorState
            title="Gallery unavailable"
            message="We couldn't load our photos right now. Please try again."
            onRetry={refetch}
          />
        ) : (
          images && <MasonryGallery images={images} onOpen={setActive} />
        )}
      </div>

      {images && (
        <Lightbox
          images={images}
          index={active}
          onClose={() => setActive(null)}
          onChange={setActive}
        />
      )}
    </div>
  );
}
