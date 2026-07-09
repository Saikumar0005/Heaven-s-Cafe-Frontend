import { Link } from "@tanstack/react-router";
import logoUrl from "@/assets/heavens-cafe-logo.png";
import { img } from "@/services/imageUrl";
import type { ImageSource } from "@/services/types";

interface LogoProps {
  className?: string;
  imgClassName?: string;
  withLink?: boolean;
  alt?: string;
  /** Optional CMS-provided logo (Sanity image ref or URL string). */
  cmsLogo?: ImageSource;
}

export function Logo({
  className = "",
  imgClassName = "h-[45px] md:h-[60px] w-auto",
  withLink = true,
  alt = "Heaven's Café — Pizza, Burger, Fries",
  cmsLogo,
}: LogoProps) {
  const src = cmsLogo ? img(cmsLogo, { h: 120 }) || logoUrl : logoUrl;

  const image = (
    <img
      src={src}
      alt={alt}
      className={`${imgClassName} object-contain select-none`}
      draggable={false}
    />
  );

  if (!withLink) return <div className={className}>{image}</div>;

  return (
    <Link to="/" aria-label="Heaven's Café — Home" className={`inline-flex items-center ${className}`}>
      {image}
    </Link>
  );
}
