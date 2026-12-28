import type { Metadata, Viewport } from "next";
import { PropsWithChildren } from "react";
import { Fraunces } from "next/font/google";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Intly : les photos du jour, l'histoire du soir",
  description:
    "Choisis quelques photos de ta journée. Intly écrit une histoire du soir dont tes enfants sont les héros. Gratuit sur iPhone et Android.",
  icons: { icon: "/images/intly/icon.png", apple: "/images/intly/icon.png" },
  openGraph: {
    title: "Intly : les photos du jour, l'histoire du soir",
    description: "Choisis quelques photos de ta journée. Intly écrit une histoire dont tes enfants sont les héros.",
    locale: "fr_FR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F8FC" },
    { media: "(prefers-color-scheme: dark)", color: "#0E1424" },
  ],
};

export default function IntlyLayout({ children }: PropsWithChildren) {
  return (
    <div lang="fr" className={`intly ${fraunces.variable} min-h-screen antialiased`}>
      {children}
    </div>
  );
}
