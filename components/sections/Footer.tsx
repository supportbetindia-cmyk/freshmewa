import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { navLinks, routes, socialLinks } from "@/lib/content";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPinterestP, FaQuora, FaReddit, FaXTwitter, FaYoutube } from "react-icons/fa6";
import NewsletterForm from "../NewsletterForm";
import m1 from "@/public/images/hero/makhana-1.webp";
import m3 from "@/public/images/hero/makhana-3.webp";
import m5 from "@/public/images/hero/makhana-5.webp";
import spicedBowl from "@/public/images/hero/makhana-bowl-spiced.webp";
import logo from "@/public/images/logo-light.webp";
import trioCombo from "@/public/images/combos/trio-makhana-combo.webp";

const heading = "font-display text-xl italic text-gold-soft";

const pieces: { src: StaticImageData; x: number; y: number; size: string; rotate: number; desktopOnly?: boolean }[] = [
  { src: m1, x: 10, y: 32, size: "w-9 sm:w-12", rotate: 14, desktopOnly: true },
  { src: m5, x: 28, y: 63, size: "w-10 sm:w-14", rotate: -18 },
  { src: m3, x: 36, y: 70, size: "w-8 sm:w-11", rotate: 35, desktopOnly: true },
  { src: m1, x: 64, y: 70, size: "w-8 sm:w-11", rotate: -32, desktopOnly: true },
  { src: m3, x: 72, y: 63, size: "w-10 sm:w-14", rotate: 22 },
  { src: m5, x: 90, y: 32, size: "w-9 sm:w-12", rotate: -10, desktopOnly: true },
];

/** Icon per social profile in socialLinks (lib/content.ts), by label. */
const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Instagram: FaInstagram,
  Facebook: FaFacebookF,
  YouTube: FaYoutube,
  Pinterest: FaPinterestP,
  LinkedIn: FaLinkedinIn,
  X: FaXTwitter,
  Reddit: FaReddit,
  Quora: FaQuora,
};

export default function Footer() {
  return (
    <footer
      style={{ "--curve": "clamp(2.5rem, 6vw, 6rem)" } as React.CSSProperties}
      className="relative text-cream"
    >
      <div aria-hidden className="pointer-events-none relative bg-cream pt-[clamp(8.5rem,18vw,15rem)]">
        <div className="absolute bottom-[calc(var(--curve)*0.05)] left-1/2 z-10 w-[clamp(13rem,30vw,25rem)] -translate-x-1/2">
          <Image
            src={spicedBowl}
            quality={75}
            alt=""
            sizes="(min-width: 1024px) 25rem, 60vw"
            className="h-auto w-full drop-shadow-[0_24px_24px_rgba(20,36,16,0.35)]"
          />
        </div>

        <div className="relative h-[var(--curve)]">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <path d="M0 0 C360 100 1080 100 1440 0 L1440 101 L0 101 Z" className="fill-forest-deep" />
          </svg>
          {pieces.map((p, i) => (
            <div
              key={i}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              className={`absolute z-20 -translate-x-1/2 -translate-y-[75%] ${p.desktopOnly ? "max-sm:hidden" : ""}`}
            >
              <Image
                src={p.src}
                alt=""
                sizes="56px"
                style={{ rotate: `${p.rotate}deg` }}
                className={`h-auto drop-shadow-[0_6px_6px_rgba(20,36,16,0.35)] ${p.size}`}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="relative -mt-px overflow-hidden bg-forest-deep px-5 pt-20 sm:px-8 sm:pt-24">
        <Mountains />

        <div className="relative mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.85fr_1fr_1.35fr] lg:gap-10">
          <div className="flex flex-col">
            <Link href="/" aria-label="Fresh Mewa home" className="self-start">
              <Image src={logo} alt="Fresh Mewa" sizes="12rem" className="h-auto w-40 lg:w-48" />
            </Link>
            <p className="mt-6 max-w-xs font-poster text-3xl leading-[0.95] text-balance">Roasted makhana made for everyday cravings.</p>
            <h2 className={`${heading} mt-8 lg:mt-auto lg:pt-8`}>Follow Us</h2>
            <ul className="mt-3 grid w-fit grid-cols-4 gap-2.5">
              {socialLinks.map((l) => {
                const Icon = socialIcons[l.label];
                return (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Fresh Mewa on ${l.label} (opens in a new tab)`}
                      title={l.label}
                      className="grid size-11 place-items-center rounded-full bg-forest-soft transition-[background-color,color,translate] duration-300 ease-premium hover:bg-gold-soft hover:text-forest-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-soft motion-safe:hover:-translate-y-1"
                    >
                      {Icon ? <Icon className="size-5" /> : <span className="text-xs">{l.label}</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-labelledby="footer-shop">
            <h2 id="footer-shop" className={heading}>Shop & Pages</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 sm:block">
              {[{ label: "Home", href: "/" }, ...navLinks].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-2 font-poster text-2xl leading-none transition-[color,translate] duration-300 ease-premium hover:text-gold-soft motion-safe:hover:translate-x-1.5">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col sm:max-lg:col-span-2 sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:gap-12">
            <nav aria-labelledby="footer-know">
              <h2 id="footer-know" className={heading}>Know More</h2>
              <ul className="mt-3">
                {[
                  { label: "Shipping & Returns", href: routes.shipping },
                  { label: "Terms & Conditions", href: routes.terms },
                  { label: "Privacy Policy", href: routes.privacy },
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block py-2 text-cream/85 underline decoration-transparent underline-offset-4 transition-colors hover:text-gold-soft hover:decoration-current">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-8 sm:max-lg:mt-0 lg:mt-auto">
              <p className="mt-3 text-sm text-cream/70">FSSAI Lic. No.</p>
              <p className="mt-1 font-poster text-2xl leading-none tabular-nums">23326006005109</p>
            </div>
          </div>

          <div className="relative flex flex-col overflow-hidden rounded-[2rem] bg-gold-soft px-6 pt-7 text-forest sm:max-lg:col-span-2 sm:max-lg:grid sm:max-lg:grid-cols-2 sm:max-lg:gap-8 lg:px-7">
            <div className="sm:max-lg:pb-5">
              <h2 className="font-poster text-4xl leading-[0.92] text-balance">Sign Up for Our Newsletter</h2>
              <NewsletterForm />
            </div>
            <Link href={`${routes.shop}#combos`} aria-label="Shop combo offers" className="group relative mt-auto block pt-10 focus-visible:outline-2 focus-visible:outline-forest">
              {/* The round badge from the jar label, behind the jars. */}
              <span aria-hidden className="absolute left-1/2 top-0 aspect-square w-full max-w-md -translate-x-1/2 rounded-full bg-forest outline-2 -outline-offset-10 outline-dashed outline-cream/50" />
              <Image
                src={trioCombo}
                alt=""
                sizes="(min-width: 1024px) 22rem, 26rem"
                className="relative mx-auto -mb-[6%] h-auto w-full max-w-md transition-transform duration-700 ease-premium motion-safe:group-hover:-translate-y-3"
              />
            </Link>
          </div>
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col gap-2 pb-6 pt-12 text-sm text-cream/70 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Fresh Mewa. All rights reserved.</p>
          <a href="https://www.digivanta.co/" className="transition-colors hover:text-gold-soft">Design By Digivanta</a>
        </div>
      </div>
    </footer>
  );
}

/** The hand-drawn mountains from the jar label, fading into the green behind the columns. */
function Mountains() {
  return (
    <svg
      aria-hidden
      viewBox="0 40 640 200"
      preserveAspectRatio="xMidYMin slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none absolute inset-x-0 top-4 h-72 w-full text-gold-soft/20 [mask-image:linear-gradient(black_20%,transparent)] sm:h-[26rem]"
    >
      {/* ridges */}
      <path d="M-10 176 L44 118 L66 132 L128 52 L150 78 L166 70 L236 150 L262 132 L318 190" />
      <path d="M212 124 L286 64 L306 84 L322 76 L402 160 L428 146 L520 214" />
      <path d="M396 154 L452 112 L474 128 L560 206 L650 236" />
      {/* shading */}
      <path d="M128 52 L120 84 L134 98 L122 128 L140 150 L130 182" />
      <path d="M150 78 L156 104 L176 122 L180 150 M166 70 L186 108 L206 128 L212 156" />
      <path d="M116 68 L98 104 L104 122 L84 150 M94 96 L72 130 L74 150 M44 118 L38 146 L50 164" />
      <path d="M286 64 L280 96 L296 112 L288 142 L304 170 M306 84 L318 112 L338 130 L344 160" />
      <path d="M322 76 L346 116 L370 138 L378 166 M272 76 L254 108 L262 126" />
      <path d="M452 112 L448 138 L462 154 L456 180 M474 128 L488 154 L508 170" />
    </svg>
  );
}
