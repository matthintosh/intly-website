import Image from "next/image";
import Link from "next/link";

export const APP_STORE_URL = "https://apps.apple.com/fr/app/intly/id6736653996";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=io.geniuscodecraft.intly&pcampaignid=web_share";
export const SUPPORT_EMAIL = "matthieu@geniuscodecraft.io";

const STAR_PATH = "M50 10 C51.6 18 53.2 19.6 61 21 C53.2 22.4 51.6 24 50 32 C48.4 24 46.8 22.4 39 21 C46.8 19.6 48.4 18 50 10 Z";
const WORDMARK_STAR = "M12 1 C12.9 8 14 9.1 23 12 C14 14.9 12.9 16 12 23 C11.1 16 10 14.9 1 12 C10 9.1 11.1 8 12 1 Z";

/** The app icon: an open book with a yellow star rising from its spine, on a blue tile. */
export function LogoTile({ size, className = "" }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <rect width={100} height={100} rx={23} fill="#3155D4" />
      <g transform="translate(10 10) scale(0.8)">
        <path d="M50 38 C40 31 28 30 18 33 L18 72 C28 69 40 70 50 77 Z" fill="#FFFFFF" />
        <path d="M50 38 C60 31 72 30 82 33 L82 72 C72 69 60 70 50 77 Z" fill="#FFFFFF" opacity={0.88} />
        {size >= 64 && (
          <path
            d="M25 44 C32 42 38 43 44 46 M25 52 C32 50 38 51 44 54 M25 60 C32 58 38 59 44 62"
            stroke="#3155D4"
            strokeWidth={2}
            strokeLinecap="round"
            fill="none"
            opacity={0.35}
          />
        )}
        <path d={STAR_PATH} fill="#FFC94D" />
      </g>
    </svg>
  );
}

/** Four-point star, the same shape as the dot of the wordmark's i. */
export function Star({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d={WORDMARK_STAR} fill="currentColor" />
    </svg>
  );
}

/** "ıntly" in Fraunces 600: a dotless ı with the yellow star standing in for the dot. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-serif font-semibold tracking-[-0.02em] leading-none ${className}`} aria-label="intly">
      <span aria-hidden="true" className="relative inline-block">
        {"\u0131"}
        <Star
          className="absolute text-[#FFC94D]"
          style={{ width: "0.39em", height: "0.39em", top: "-0.04em", left: "50%", transform: "translateX(-50%)" }}
        />
      </span>
      <span aria-hidden="true">ntly</span>
    </span>
  );
}

export function Brand({ size = "md" }: { size?: "md" | "sm" }) {
  const tile = size === "md" ? 36 : 30;
  return (
    <Link href="/intly" className="inline-flex items-center gap-2.5 rounded-lg" aria-label="Intly, accueil">
      <LogoTile size={tile} />
      <Wordmark className={size === "md" ? "text-[1.75rem]" : "text-2xl"} />
    </Link>
  );
}

export function StoreBadges({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <a href={APP_STORE_URL} className="rounded-[10px] transition-opacity hover:opacity-85">
        <Image src="/images/AppStoreDownload.svg" alt="Télécharger dans l'App Store" width={168} height={53} />
      </a>
      <a href={PLAY_STORE_URL} className="rounded-[10px] transition-opacity hover:opacity-85">
        <Image
          src="/images/GooglePlayDownload.png"
          alt="Disponible sur Google Play"
          width={180}
          height={53}
          className="h-[53px] w-auto"
        />
      </a>
    </div>
  );
}

/** A phone frame around one of the app's screenshots (1206 × 2622). */
export function Phone({
  src,
  alt,
  priority,
  className = "",
}: {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[2.75rem] bg-[#162033] p-[9px] shadow-[0_30px_60px_-20px_rgba(22,32,51,0.35)] ring-1 ring-black/5 ${className}`}
    >
      <div className="relative aspect-[1206/2622] overflow-hidden rounded-[2.2rem] bg-[#F5F8FC]">
        <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 300px, 260px" className="object-cover" />
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-lg-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <Brand size="sm" />
        <nav aria-label="Liens utiles" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-lg-muted">
          <Link href="/intly/support" className="hover:text-lg-ink">
            Support
          </Link>
          <Link href="/intly/privacy" className="hover:text-lg-ink">
            Politique de confidentialité
          </Link>
          <Link href="/intly/legal" className="hover:text-lg-ink">
            Mentions légales
          </Link>
        </nav>
        <p className="text-sm text-lg-muted">© {new Date().getFullYear()} GeniusCodeCraft</p>
      </div>
    </footer>
  );
}
