import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from "react-icons/hi";
import { useSiteSettings, useSettings } from "@/hooks/useCmsData";
import { Logo } from "@/components/Logo";

export function Footer() {
  const { data: s, loading } = useSiteSettings();
  const { data: brand } = useSettings();

  const siteTitle = brand?.siteTitle ?? "Heaven's Café";
  const tagline =
    brand?.seoDescription ??
    "Fresh pizza, juicy burgers, and crispy fries — made fresh every day.";

  return (
    <footer className="mt-24 bg-secondary text-secondary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-10 md:grid-cols-4">
        <div>
          <Logo withLink={false} imgClassName="h-16 w-auto" cmsLogo={brand?.logo} alt={siteTitle} />
          <div className="mt-3 font-display text-xl font-bold text-white">{siteTitle}</div>
          <p className="mt-3 text-sm text-white/70">{tagline}</p>
        </div>


        <div>
          <h4 className="font-display text-lg mb-4">Visit</h4>
          {loading || !s ? (
            <div className="space-y-3">
              <div className="h-3 w-40 animate-pulse rounded bg-white/10" />
              <div className="h-3 w-32 animate-pulse rounded bg-white/10" />
              <div className="h-3 w-36 animate-pulse rounded bg-white/10" />
            </div>
          ) : (
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex gap-3"><HiOutlineLocationMarker className="mt-0.5 shrink-0 text-accent" />{s.address}</li>
              <li className="flex gap-3"><HiOutlinePhone className="mt-0.5 shrink-0 text-accent" />{s.phone}</li>
              <li className="flex gap-3"><HiOutlineMail className="mt-0.5 shrink-0 text-accent" />{s.email}</li>
            </ul>
          )}
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Hours</h4>
          {loading || !s ? (
            <div className="space-y-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-3 w-full animate-pulse rounded bg-white/10" />
              ))}
            </div>
          ) : (
            <ul className="space-y-2 text-sm text-white/80">
              {s.openingHours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span>{h.day}</span>
                  <span className="text-white/60">{h.hours}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Follow</h4>
          <div className="flex gap-3">
            {[
              { Icon: FaInstagram, href: s?.social.instagram ?? "#" },
              { Icon: FaFacebookF, href: s?.social.facebook ?? "#" },
              { Icon: FaTwitter, href: s?.social.twitter ?? "#" },
            ].map(({ Icon, href }, i) => (
              <a
                key={i}
                href={href}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-primary"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 text-center text-xs text-white/60">
          © {new Date().getFullYear()} {siteTitle}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
