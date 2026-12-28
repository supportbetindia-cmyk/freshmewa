"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, ShoppingBag, User, X } from "lucide-react";
import Logo from "./Logo";
import logo from "@/public/images/logo.webp";
import CartDrawer from "./CartDrawer";
import OfferBar from "./OfferBar";
import dynamic from "next/dynamic";
import { useSessionUser } from "./auth/useSessionUser";
import { cart, countItems, useCart } from "@/lib/cart";
import { ease } from "@/lib/motion";
import { navLinks } from "@/lib/content";

// The login pop-up pulls in the auth SDK (~400 KB), so it loads only when first opened.
const AuthDialog = dynamic(() => import("./auth/AuthDialog"), { ssr: false });

const iconBtn =
  "relative grid size-10 place-items-center rounded-full text-forest transition-colors hover:bg-forest/5 focus-visible:outline-2 focus-visible:outline-gold";
const pill = "inline-flex h-10 items-center justify-center rounded-full px-3 text-sm font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-gold sm:px-4";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [auth, setAuth] = useState<{ open: boolean; signup: boolean; next: string; loaded: boolean }>({ open: false, signup: false, next: "/", loaded: false });
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const user = useSessionUser();
  const { lines, open: cartOpen } = useCart();
  const cartCount = countItems(lines);
  const locked = open || cartOpen;
  const showOffers = pathname !== "/checkout/success"; // no offers on the thank-you page: they have just bought

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  useEffect(() => {
    if (!locked) return;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      cart.close();
    };
    addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      removeEventListener("keydown", onKey);
    };
  }, [locked]);

  const openAuth = (signup: boolean) => {
    setOpen(false);
    setAuth({ open: true, signup, next: window.location.pathname + window.location.search, loaded: true }); // come back to this page after login
  };

  const goTo = (e: React.MouseEvent, href: string) => {
    setOpen(false);
    const [path, hash] = href.split("#");
    if (!hash || path !== pathname) return;
    e.preventDefault();
    document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" }); // [id] scroll-margin in globals.css keeps it clear of the navbar
  };

  const initial = user ? (user.name || user.email).trim().charAt(0).toUpperCase() : "";

  return (
    <>
      <header
        style={{ "--enter-y": "-24px", animationDuration: "0.9s", animationDelay: "0.2s" } as React.CSSProperties}
        className="enter-fade-up fixed inset-x-0 top-0 z-50"
      >
        <nav
          aria-label="Main"
          className={`relative flex h-16 items-center justify-between gap-3 border-b bg-cream/95 px-4 backdrop-blur-md transition-[box-shadow,border-color] duration-500 sm:h-20 sm:px-8 ${
            scrolled ? "border-forest/15 shadow-[0_10px_30px_-18px_rgba(30,52,24,0.35)]" : "border-transparent"
          }`}
        >
          <Link href="/" aria-label="Fresh Mewa home" className="shrink-0">
            <img src={logo.src} alt="Fresh Mewa" loading="eager" className="h-12 w-auto sm:h-16" />
          </Link>

          <ul className="hidden min-w-0 flex-1 items-center justify-center lg:flex xl:gap-1">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={(e) => goTo(e, l.href)} className="whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold text-forest hover:bg-forest/5 xl:px-3">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 sm:gap-2">
            <button type="button" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(true)} className={`${iconBtn} lg:hidden`}>
              <Menu className="size-5" strokeWidth={1.6} />
            </button>
            {user === undefined && <span aria-hidden className="h-10 w-24" />}
            {user === null && (
              <>
                <button type="button" onClick={() => openAuth(false)} className={`${pill} border border-forest/25 text-forest hover:border-forest`}>
                  Log in
                </button>
                <button type="button" onClick={() => openAuth(true)} className={`${pill} bg-forest text-cream hover:bg-forest-soft max-sm:hidden`}>
                  Sign up
                </button>
              </>
            )}
            {user && (
              <Link href="/account" rel="nofollow" prefetch={false} aria-label="My account" title={user.email}
                className="grid size-10 place-items-center rounded-full bg-forest text-sm font-bold text-cream hover:bg-forest-soft focus-visible:outline-2 focus-visible:outline-gold">
                {initial || <User className="size-4" strokeWidth={1.8} />}
              </Link>
            )}
            <button type="button" onClick={cart.open} aria-label={`Open cart, ${cartCount} items`} className={iconBtn}>
              <ShoppingBag className="size-[1.15rem]" strokeWidth={1.6} />
              <AnimatePresence initial={false} mode="popLayout">
                <m.span
                  key={cartCount}
                  initial={{ scale: 1.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 28 }}
                  className="absolute right-0.5 top-0.5 grid size-[1.1rem] place-items-center rounded-full bg-gold text-[0.62rem] font-semibold text-cream"
                >
                  {cartCount}
                </m.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
        {showOffers && <OfferBar />}
      </header>
      {/* Pages already clear the fixed navbar; this adds room for the offer bar below it. */}
      {showOffers && <div aria-hidden className="h-(--offer-h)" />}

      <AnimatePresence>
        {open && (
          <>
            <m.div
              key="scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] bg-forest/30 backdrop-blur-[2px]"
            />
            <m.div
              key="drawer"
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.6, ease }}
              className="grain fixed inset-y-0 left-0 z-[70] flex w-[min(86vw,380px)] flex-col overflow-hidden bg-cream px-6 pb-8 pt-6"
            >
              <div className="flex items-center justify-between">
               <Link href="/" aria-label="Fresh Mewa home" className="shrink-0">
            <img src={logo.src} alt="Fresh Mewa" loading="eager" className="h-12 w-auto sm:h-16" />
          </Link>
                <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className={iconBtn} autoFocus>
                  <X className="size-5" strokeWidth={1.6} />
                </button>
              </div>

              <ul className="mt-14 space-y-1">
                {navLinks.map((l, i) => (
                  <m.li
                    key={l.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.06 }}
                  >
                    <Link href={l.href} onClick={(e) => goTo(e, l.href)} className="flex items-baseline justify-between border-b border-forest/10 py-4 font-display text-3xl text-forest">
                      {l.label}
                      <span className="font-sans text-xs text-ink-muted">0{i + 1}</span>
                    </Link>
                  </m.li>
                ))}
              </ul>

              <div className="mt-auto flex gap-3 text-sm font-semibold text-forest">
                {user ? (
                  <Link href="/account" rel="nofollow" prefetch={false} onClick={() => setOpen(false)} className="flex flex-1 items-center justify-center gap-2 rounded-full bg-forest py-3 text-cream">
                    <User className="size-4" strokeWidth={1.6} /> My account
                  </Link>
                ) : (
                  <>
                    <button type="button" onClick={() => openAuth(false)} className="flex-1 rounded-full border border-forest/25 py-3">Log in</button>
                    <button type="button" onClick={() => openAuth(true)} className="flex-1 rounded-full bg-forest py-3 text-cream">Sign up</button>
                  </>
                )}
              </div>
              <span aria-hidden className="pointer-events-none absolute -bottom-10 -right-6 font-deva text-[11rem] leading-none text-gold/10">
                मेवा
              </span>
            </m.div>
          </>
        )}
      </AnimatePresence>

      {auth.loaded && <AuthDialog open={auth.open} next={auth.next} signup={auth.signup} onClose={() => setAuth((a) => ({ ...a, open: false }))} />}
      <CartDrawer />
    </>
  );
}
