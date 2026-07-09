import { createFileRoute } from "@tanstack/react-router";
import { HiOutlineLocationMarker, HiOutlinePhone, HiOutlineMail } from "react-icons/hi";
import { SectionHeading } from "@/components/SectionHeading";
import { InfoCard } from "@/components/address/InfoCard";
import { HoursCard } from "@/components/address/HoursCard";
import { MapEmbed } from "@/components/address/MapEmbed";
import { AddressSkeleton } from "@/components/skeletons";
import { ErrorState } from "@/components/ErrorState";
import { useSiteSettings } from "@/hooks/useCmsData";

export const Route = createFileRoute("/address")({
  head: () => ({
    meta: [
      { title: "Visit Us — Heaven's Café" },
      { name: "description", content: "Visit Heaven's Café near Sri Chaitanya High School, Sri Rama Theater Road, Nandikotkur, Andhra Pradesh." },
      { property: "og:title", content: "Visit Us — Heaven's Café" },
      { property: "og:description", content: "Find our address, hours, and contact info in Nandikotkur, Andhra Pradesh." },
    ],
  }),
  component: AddressPage,
});

function AddressPage() {
  const { data: s, loading, error, refetch } = useSiteSettings();

  return (
    <div className="mx-auto max-w-7xl px-6 pt-16 pb-24">
      <SectionHeading
        eyebrow="Visit"
        title={<>Come <span className="text-gradient">say hello</span></>}
        subtitle="Reservations recommended on weekends. Walk-ins always welcome at the bar."
      />

      {loading ? (
        <AddressSkeleton />
      ) : error || !s ? (
        <div className="mt-14">
          <ErrorState
            title="Location info unavailable"
            message="We couldn't load our address details right now. Please try again."
            onRetry={refetch}
          />
        </div>
      ) : (
        <>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <InfoCard
              Icon={HiOutlineLocationMarker}
              title="Address"
              value={
                s.addressLines ? (
                  <span className="block space-y-0.5 leading-snug">
                    {s.addressLines.map((line, i) => (
                      <span key={i} className="block">{line}</span>
                    ))}
                  </span>
                ) : (
                  s.address
                )
              }
              index={0}
            />
            <InfoCard Icon={HiOutlinePhone} title="Phone" value={s.phone} index={1} />
            <InfoCard Icon={HiOutlineMail} title="Email" value={s.email} index={2} />
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
            <HoursCard hours={s.openingHours} />
            <MapEmbed src={s.mapEmbed} title="Heaven's Café location" />
          </div>
        </>
      )}
    </div>
  );
}
