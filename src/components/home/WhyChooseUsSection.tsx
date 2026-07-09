import { FaLeaf, FaFire, FaHeart, FaAward, FaStar } from "react-icons/fa";
import type { IconType } from "react-icons";
import { SectionHeading } from "@/components/SectionHeading";
import { PerkCard } from "@/components/PerkCard";
import { usePerks } from "@/hooks/useCmsData";

const iconMap: Record<string, IconType> = {
  leaf: FaLeaf,
  fire: FaFire,
  heart: FaHeart,
  award: FaAward,
  star: FaStar,
};

export function WhyChooseUsSection() {
  const { data } = usePerks();

  return (
    <section className="mx-auto max-w-7xl px-6 py-24">
      <SectionHeading
        eyebrow="Why us"
        title={<>Craft you can <span className="text-gradient">taste</span></>}
      />
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {data?.map((p, i) => (
          <PerkCard
            key={p._id}
            Icon={iconMap[p.icon ?? "star"] ?? FaStar}
            title={p.title}
            copy={p.copy}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}
