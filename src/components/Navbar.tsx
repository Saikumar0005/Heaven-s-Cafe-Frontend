import { Link, useRouterState } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";
import { Logo } from "@/components/Logo";
import { useSettings } from "@/hooks/useCmsData";

const fallbackLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/address", label: "Address" },
  { href: "/about", label: "About Us" },
  { href: "/gallery", label: "Gallery" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { data: settings } = useSettings();

  const links = settings?.navLinks?.length ? settings.navLinks : fallbackLinks;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-soft" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Logo cmsLogo={settings?.logo} alt={settings?.siteTitle ?? "Heaven's Café"} />

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                to={l.href}
                className="relative px-4 py-2 text-sm font-medium uppercase tracking-wider text-secondary/80 transition-colors hover:text-primary"
              >
                {l.label}
                {active && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <motion.a
          href="https://wa.me/c/918247026306"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order on WhatsApp"
          title="Order via WhatsApp"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#1EBE5D] hover:shadow-lg md:px-4 md:py-2.5 lg:px-6 lg:py-3"
        >
          <FaWhatsapp size={18} />
          <span>Order Now</span>
        </motion.a>

        <motion.a
          href="https://wa.me/c/918247026306"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order on WhatsApp"
          title="Order via WhatsApp"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="md:hidden grid h-10 w-10 place-items-center rounded-full bg-[#25D366] text-white shadow-md transition-all duration-300 hover:bg-[#1EBE5D] hover:shadow-lg"
        >
          <FaWhatsapp size={22} />
        </motion.a>

        <button
          className="md:hidden grid h-10 w-10 place-items-center rounded-full glass text-secondary"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <HiX size={22} /> : <HiMenu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="md:hidden glass mx-4 mb-4 rounded-2xl p-4 shadow-soft"
          >
            <ul className="flex flex-col">
              {links.map((l) => {
                const active = pathname === l.href;
                return (
                  <li key={l.href}>
                    <Link
                      to={l.href}
                      className={`block rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-wider transition-colors ${
                        active
                          ? "bg-primary text-primary-foreground"
                          : "text-secondary hover:bg-muted"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
              <li className="mt-2">
                <motion.a
                  href="https://wa.me/c/918247026306"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Order on WhatsApp"
                  title="Order via WhatsApp"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:bg-[#1EBE5D] hover:shadow-lg"
                >
                  <FaWhatsapp size={18} />
                  Order Now
                </motion.a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
