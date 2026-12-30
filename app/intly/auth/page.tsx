"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { Brand, StoreBadges } from "../components/brand";

function buildDeepLink(tokenHash: string | null, type: string | null): string | null {
  if (!tokenHash || !type) return null;
  const params = new URLSearchParams({ token_hash: tokenHash, type });
  return `io.geniuscodecraft.intly://authentication/mail-verification?${params.toString()}`;
}

function Auth() {
  const searchParams = useSearchParams();
  const attemptedRef = useRef(false);

  const tokenHash = searchParams.get("token_hash");
  const type = searchParams.get("type");
  const deepLink = useMemo(() => buildDeepLink(tokenHash, type), [tokenHash, type]);

  useEffect(() => {
    if (!deepLink || attemptedRef.current) return;
    attemptedRef.current = true;
    window.location.href = deepLink;
  }, [deepLink]);

  const isRecovery = type === "recovery";

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-5 py-16 text-center">
      <Brand size="md" />

      <div className="mt-8 w-full rounded-[22px] border border-lg-line bg-lg-surface p-7 sm:p-9">
        {deepLink ? (
          <>
            <h1 className="font-serif text-2xl font-semibold leading-snug sm:text-3xl">
              {isRecovery ? "Choisis ton nouveau mot de passe" : "Ouverture d'Intly…"}
            </h1>
            <p className="mt-3 text-[15px] leading-relaxed text-lg-muted">
              Si l&apos;application ne s&apos;est pas ouverte automatiquement, touche le bouton ci-dessous depuis ton
              téléphone.
            </p>
            <a
              href={deepLink}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-lg-primary px-6 py-3.5 text-[15px] font-semibold text-white transition-opacity hover:opacity-90"
            >
              Ouvrir dans Intly
            </a>
          </>
        ) : (
          <>
            <h1 className="font-serif text-2xl font-semibold leading-snug sm:text-3xl">Lien invalide ou incomplet</h1>
            <p className="mt-3 text-[15px] leading-relaxed text-lg-muted">
              Ce lien ne contient pas les informations nécessaires. Demande un nouveau lien depuis l&apos;application
              Intly.
            </p>
          </>
        )}
      </div>

      <p className="mt-8 text-sm text-lg-muted">Tu n&apos;as pas encore l&apos;application&nbsp;?</p>
      <StoreBadges className="mt-3 justify-center" />
    </main>
  );
}

export default function IntlyAuthentication() {
  return (
    <Suspense>
      <Auth />
    </Suspense>
  );
}
