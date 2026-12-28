import { SUPPORT_EMAIL } from "../components/brand";

export const metadata = { title: "Support · Intly" };

export default function Support() {
  return (
    <article className="intly-doc">
      <h1>Support et assistance</h1>
      <h2>Une question ? Un problème avec l&apos;application ?</h2>
      <p>
        Pour toute question ou aide dans l&apos;utilisation de l&apos;application Intly, écris-nous à{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. Indique si possible ton modèle de téléphone et ce qui
        s&apos;est passé : nous te répondrons au plus vite.
      </p>
    </article>
  );
}
