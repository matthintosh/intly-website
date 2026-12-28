import { BookOpen, FileText, Library, Moon, Star as StarIcon, Sun, Type, Volume2 } from "lucide-react";
import Link from "next/link";
import { Navbar } from "./components/Navbar";
import { LogoTile, Phone, SiteFooter, Star, StoreBadges } from "./components/brand";

export default function Intly() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Reading />
        <Books />
        <Family />
        <Bedtime />
      </main>
      <SiteFooter />
    </>
  );
}

/* ---------- Hero ---------- */

function Cover({
  tint,
  spine,
  icon: Icon,
  iconFill,
  className = "",
}: {
  tint: string;
  spine: string;
  icon: typeof Moon;
  iconFill: string;
  className?: string;
}) {
  return (
    <div
      className={`flex aspect-[4/5] items-center justify-center rounded-[6px_18px_18px_6px] ${className}`}
      style={{ background: tint, boxShadow: `inset 10px 0 0 ${spine}, 0 18px 40px -16px rgba(22,32,51,0.35)` }}
      aria-hidden="true"
    >
      <Icon size={48} strokeWidth={1.75} color="#162033" fill={iconFill} />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-8 lg:pb-28 lg:pt-20">
        <div>
          <h1 className="font-serif text-[2.75rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-6xl lg:text-[3.75rem] xl:text-[4rem]">
            Les photos du jour, <br className="hidden sm:block" />
            l&apos;histoire du soir
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-lg-muted sm:text-xl">
            Choisis quelques photos de ta journée. Intly écrit une histoire dont tes enfants sont les héros, à lire
            ensemble au moment du coucher.
          </p>
          <StoreBadges className="mt-9" />
          <p className="mt-4 text-sm text-lg-muted">Gratuit sur iPhone et Android.</p>
        </div>

        <div className="relative mx-auto w-full max-w-[420px]">
          {/* The three covers from the app's welcome screen fan out from behind the phone. */}
          <div className="absolute -inset-x-[3%] top-[20%] xl:-inset-x-[8%] flex justify-between">
            <Cover tint="#8DB8D9" spine="#7399BA" icon={Moon} iconFill="#7399BA" className="fan-left w-[44%] origin-bottom-right" />
            <Cover tint="#8FB39A" spine="#76987F" icon={Sun} iconFill="#76987F" className="fan-right w-[44%] origin-bottom-left" />
          </div>
          <Phone
            src="/images/intly/library.jpg"
            alt="La bibliothèque d'Intly : des histoires et un livre rangés en couvertures, avec leurs photos."
            priority
            className="relative mx-auto w-[64%]"
          />
          <Cover
            tint="#F2C94C"
            spine="#D4AA35"
            icon={StarIcon}
            iconFill="#C9A43E"
            className="absolute -bottom-10 left-[2%] w-[27%] -rotate-6"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- How it works ---------- */

const STEPS = [
  {
    title: "Choisis les photos du jour",
    body: "Le parc, le goûter, la cabane sous la table. Chaque photo devient une page, dans l'ordre que tu choisis.",
  },
  {
    title: "Choisis les héros",
    body: "Touche les enfants qui étaient de la journée. Seuls ceux que tu choisis deviennent des personnages.",
  },
  {
    title: "Ajoute un peu de magie, si tu veux",
    body: "Un thème pour l'aventure, ou rien du tout : l'histoire suit alors simplement vos photos.",
  },
];

/** The step dots from the app's creation flow: the current step is a wide pill. */
function StepDots({ current }: { current: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className={`h-2 rounded-full ${i === current ? "w-6 bg-lg-primary" : "w-2 bg-lg-line"}`}
        />
      ))}
    </div>
  );
}

function HowItWorks() {
  return (
    <section id="comment" className="scroll-mt-16 border-t border-lg-line bg-lg-surface">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <h2 className="max-w-2xl font-serif text-4xl font-semibold leading-tight tracking-[-0.01em] sm:text-5xl">
          Trois gestes, et l&apos;histoire s&apos;écrit
        </h2>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_300px] lg:gap-20">
          <ol className="grid gap-10 sm:grid-cols-3 lg:grid-cols-1 lg:gap-0">
            {STEPS.map((step, i) => (
              <li key={step.title} className="lg:border-b lg:border-lg-line lg:py-8 lg:first:pt-0">
                <div className="flex items-center gap-3 text-sm font-medium text-lg-muted">
                  <StepDots current={i} />
                  <span>{i + 1}/3</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold leading-snug">{step.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-lg-muted">{step.body}</p>
              </li>
            ))}
            <li className="pt-2 sm:col-span-3 lg:col-span-1 lg:pt-8">
              <p className="font-serif text-2xl italic leading-snug">
                «&nbsp;Alors, que pourrais-je bien t&apos;inventer&nbsp;? »
              </p>
              <p className="mt-2 max-w-md leading-relaxed text-lg-muted">
                Intly écrit l&apos;histoire en général en moins d&apos;une minute. Si quelque chose se passe mal, tes
                photos restent là : réessayer ne prend qu&apos;un geste.
              </p>
            </li>
          </ol>

          <Phone
            src="/images/intly/writing.jpg"
            alt="Intly en train d'écrire l'histoire : un livre ouvert et le message « J'écris ton histoire… »."
            className="mx-auto w-[260px] lg:sticky lg:top-24 lg:w-full lg:self-start"
          />
        </div>
      </div>
    </section>
  );
}

/* ---------- Reading ---------- */

function Reading() {
  return (
    <section id="lecture" className="scroll-mt-16 border-t border-lg-line">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[300px_1fr] lg:gap-20 lg:py-28">
        <Phone
          src="/images/intly/reader.jpg"
          alt="La lecture d'un livre dans Intly, avec le bouton « Lire à voix haute »."
          className="order-2 mx-auto w-[260px] lg:order-1 lg:w-full"
        />

        <div className="order-1 lg:order-2">
          <h2 className="max-w-xl font-serif text-4xl font-semibold leading-tight tracking-[-0.01em] sm:text-5xl">
            Une histoire qui se lit comme un livre
          </h2>

          {/* A page of story, with the sentence being read aloud highlighted as in the app. */}
          <figure className="mt-10 rounded-[8px_22px_22px_8px] border border-lg-line bg-lg-surface p-7 shadow-[inset_6px_0_0_var(--l-raised)] sm:p-9">
            <blockquote className="font-serif text-[1.3rem] leading-[1.6] sm:text-[1.45rem]">
              Ce matin-là, Lou et Sam ont trouvé une cascade cachée derrière les fougères.{" "}
              <mark className="rounded-md bg-[#FFC94D]/45 px-1 text-inherit [box-decoration-break:clone]">
                «&nbsp;Écoute, a chuchoté Sam, on dirait qu&apos;elle chante.&nbsp;»
              </mark>{" "}
              Lou a posé sa main sur la pierre mouillée, et la cascade s&apos;est tue.
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-2 text-sm text-lg-muted">
              <Volume2 size={16} aria-hidden="true" />
              Lecture à voix haute, page 3 sur 6
            </figcaption>
          </figure>

          <ul className="mt-10 grid gap-6 sm:grid-cols-3">
            <Feature icon={BookOpen} title="Page par page">
              Une photo, un passage. On tourne la page d&apos;un geste.
            </Feature>
            <Feature icon={Volume2} title="À voix haute">
              Intly lit l&apos;histoire et tourne les pages tout seul.
            </Feature>
            <Feature icon={Type} title="Trois tailles">
              Un texte assez grand pour les petits lecteurs.
            </Feature>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Feature({ icon: Icon, title, children }: { icon: typeof Moon; title: string; children: React.ReactNode }) {
  return (
    <li>
      <Icon size={22} strokeWidth={1.75} className="text-lg-link" aria-hidden="true" />
      <h3 className="mt-3 font-semibold">{title}</h3>
      <p className="mt-1 text-[15px] leading-relaxed text-lg-muted">{children}</p>
    </li>
  );
}

/* ---------- Books ---------- */

function Books() {
  return (
    <section id="livres" className="scroll-mt-16 border-t border-lg-line bg-lg-surface">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_300px] lg:gap-20 lg:py-28">
        <div>
          <h2 className="max-w-xl font-serif text-4xl font-semibold leading-tight tracking-[-0.01em] sm:text-5xl">
            Toutes leurs histoires, rangées sur une étagère
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-lg-muted">
            Chaque histoire rejoint ta bibliothèque. Rassemble tes préférées dans un livre : les vacances, l&apos;été,
            l&apos;année de ses quatre ans.
          </p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            <Feature icon={Library} title="Des livres">
              Choisis les histoires et la photo de couverture.
            </Feature>
            <Feature icon={FileText} title="Un PDF à partager">
              Une couverture, puis une page par photo. À imprimer ou à envoyer aux grands-parents.
            </Feature>
          </ul>
        </div>

        <Phone
          src="/images/intly/pdf.jpg"
          alt="Le PDF d'une histoire : une couverture sombre avec le titre, puis les pages illustrées par les photos."
          className="mx-auto w-[260px] lg:w-full"
        />
      </div>
    </section>
  );
}

/* ---------- Family ---------- */

const KIDS = [
  { name: "Lou", age: "6 ans", tint: "#F2C94C" },
  { name: "Sam", age: "4 ans", tint: "#A7D3D6" },
  { name: "Noé", age: "2 ans", tint: "#F08A6C" },
];

function Family() {
  return (
    <section className="border-t border-lg-line">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <h2 className="font-serif text-4xl font-semibold leading-tight tracking-[-0.01em] sm:text-5xl">
            Tes enfants, héros de chaque histoire
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-lg-muted">
            Ajoute tes enfants une fois, avec leur prénom et leur âge. Intly adapte chaque histoire à ceux qui sont
            dedans.
          </p>
        </div>

        <div className="rounded-[22px] border border-lg-line bg-lg-surface p-7 sm:p-9">
          <ul className="flex justify-around gap-4">
            {KIDS.map((k) => (
              <li key={k.name} className="flex flex-col items-center text-center">
                <span
                  className="flex h-[76px] w-[76px] items-center justify-center rounded-full font-serif text-3xl font-semibold text-[#162033] sm:h-[88px] sm:w-[88px]"
                  style={{ background: k.tint }}
                  aria-hidden="true"
                >
                  {k.name[0]}
                </span>
                <span className="mt-3 font-semibold">{k.name}</span>
                <span className="text-sm text-lg-muted">{k.age}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 border-t border-lg-line pt-6 text-[15px] leading-relaxed text-lg-muted">
            Tes photos, ainsi que les prénoms, âges et genres de tes enfants, sont utilisés uniquement pour écrire tes
            histoires.{" "}
            <Link href="/intly/privacy" className="font-medium text-lg-link underline underline-offset-4">
              Politique de confidentialité
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Bedtime CTA ---------- */

const STARS = [
  { top: "14%", left: "8%", size: 14, opacity: 0.9 },
  { top: "30%", left: "22%", size: 8, opacity: 0.5 },
  { top: "10%", left: "46%", size: 10, opacity: 0.6 },
  { top: "22%", left: "88%", size: 16, opacity: 0.85 },
  { top: "62%", left: "93%", size: 9, opacity: 0.5 },
  { top: "78%", left: "5%", size: 10, opacity: 0.55 },
  { top: "52%", left: "58%", size: 7, opacity: 0.4 },
];

function Bedtime() {
  return (
    <section id="telecharger" className="relative scroll-mt-16 overflow-hidden bg-bedtime text-bedtime-ink">
      {STARS.map((s, i) => (
        <Star
          key={i}
          className="absolute text-[#FFC94D]"
          style={{ top: s.top, left: s.left, width: s.size, height: s.size, opacity: s.opacity }}
        />
      ))}
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[1.2fr_1fr] lg:py-32">
        <div>
          <h2 className="font-serif text-4xl font-semibold leading-tight tracking-[-0.01em] sm:text-6xl">
            Ce soir, raconte-leur leur journée
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-bedtime-muted">
            Télécharge Intly et écris votre première histoire avec les photos d&apos;aujourd&apos;hui. Le soir venu, un
            petit rappel peut même t&apos;y faire penser.
          </p>
          <StoreBadges className="mt-9" />
        </div>

        {/* The evening reminder, as it shows up on the lock screen. */}
        <div className="mx-auto w-full max-w-sm">
          <p className="mb-3 text-center text-sm text-bedtime-muted">19:30</p>
          <div className="flex items-start gap-3 rounded-[22px] bg-white/10 p-4 ring-1 ring-white/10">
            <LogoTile size={38} className="shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-[15px] font-semibold">L&apos;histoire de Lou et Sam ce soir&nbsp;?</p>
                <p className="shrink-0 text-xs text-bedtime-muted">maintenant</p>
              </div>
              <p className="mt-0.5 text-[15px] text-bedtime-ink/80">Quelques photos et l&apos;histoire s&apos;écrit.</p>
            </div>
          </div>
          <p className="mt-4 text-center text-sm text-bedtime-muted">
            Choisis l&apos;heure et les jours dans les réglages de l&apos;app.
          </p>
        </div>
      </div>
    </section>
  );
}
