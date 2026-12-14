import { useEffect, useRef } from "react";
import {
  PageBackLink,
  PageHeading,
  pageContainer,
  pageTop,
} from "@/components/site/InternalPage";
import { CONTACT, ORG } from "@/lib/content";
import { usePageMeta } from "@/lib/meta";

const policyLink =
  "font-semibold text-[color:var(--site-text-blue)] underline underline-offset-2";
const policyHeading = "font-display text-2xl font-extrabold text-[#19191B]";

export default function Privacy() {
  usePageMeta(
    "Privacy e cookie",
    "Informativa sul trattamento dei dati personali e sui cookie del sito dell’Oratorio PerDiQua - ODV.",
  );
  const article = useRef(null);
  useEffect(() => {
    article.current?.focus({ preventScroll: true });
  }, []);

  return (
    <article
      ref={article}
      tabIndex={-1}
      aria-label="Privacy e cookie"
      className={`${pageContainer} ${pageTop} pb-16 md:pb-24`}
    >
      <PageBackLink to="/" state={{ scrollTo: "contatti" }}>
        Contatti
      </PageBackLink>
      <div className="mt-8">
        <PageHeading eyebrow="Informativa del sito" color="#009FE3">
          Privacy e cookie
        </PageHeading>
      </div>
      <div className="mt-8 max-w-3xl space-y-8 text-base leading-relaxed text-[#5A5960] md:text-lg">
        <p>
          Il titolare del trattamento è{" "}
          <strong className="text-[#19191B]">Oratorio PerDiQua - ODV</strong>,
          con sede in {ORG.address}. Codice fiscale {ORG.cf}. Per domande sui
          dati personali, scrivi a{" "}
          <a className={policyLink} href={"mailto:" + CONTACT.email}>
            {CONTACT.email}
          </a>
          .
        </p>

        <section className="space-y-3">
          <h2 className={policyHeading}>Dati di navigazione</h2>
          <p>
            GitHub Pages ospita il sito e registra l’indirizzo IP dei visitatori
            per la sicurezza. Cloudflare gestisce il DNS del dominio. Per i
            trattamenti tecnici necessari, l’Oratorio si basa sul proprio
            legittimo interesse a rendere disponibile e proteggere il sito. I
            criteri di conservazione e le garanzie per i trasferimenti
            internazionali sono descritti nell’
            <a
              className={policyLink}
              href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
            >
              informativa di GitHub
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className={policyHeading}>Richieste via email</h2>
          <p>
            I volontari autorizzati usano l’indirizzo del mittente e le
            informazioni contenute nel messaggio per gestire la richiesta e
            rispondere, sulla base del legittimo interesse dell’Oratorio a dare
            seguito alle comunicazioni ricevute.
          </p>
          <p>
            Le richieste ordinarie sono conservate per{" "}
            <strong className="text-[#19191B]">
              12 mesi dalla data di invio
            </strong>
            . Le richieste ancora in corso sono conservate per il tempo
            necessario a completarne la gestione.
          </p>
          <p>
            I messaggi arrivano nella casella Gmail dell’Oratorio. Google
            descrive i possibili
            <a
              className={policyLink}
              href="https://policies.google.com/privacy/frameworks?hl=it"
            >
              {" "}
              trasferimenti fuori dallo Spazio economico europeo e le relative
              garanzie
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className={policyHeading}>Cookie e servizi esterni</h2>
          <p>
            Nelle verifiche sul sito non abbiamo rilevato cookie o scritture
            negli spazi di archiviazione del browser. La homepage carica
            automaticamente alcune immagini da Unsplash. Il browser invia al
            fornitore i dati tecnici della connessione, tra cui l’indirizzo IP.
            Consulta l’
            <a className={policyLink} href="https://unsplash.com/privacy">
              informativa di Unsplash
            </a>
            .
          </p>
          <p>
            YouTube, Google Foto, le mappe e i social si aprono quando segui i
            rispettivi collegamenti. L’Oratorio pubblica le immagini delle
            attività nei limiti del consenso espresso nelle liberatorie.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className={policyHeading}>I tuoi diritti</h2>
          <p>
            Nei casi previsti dal GDPR puoi chiedere accesso, rettifica,
            cancellazione, limitazione o portabilità dei dati, opporti al
            trattamento o revocare il consenso. Scrivi a{" "}
            <a className={policyLink} href={"mailto:" + CONTACT.email}>
              {CONTACT.email}
            </a>
            . Puoi anche presentare un{" "}
            <a
              className={policyLink}
              href="https://www.garanteprivacy.it/home/diritti/come-agire-per-tutelare-i-tuoi-dati-personali"
            >
              reclamo al Garante per la protezione dei dati personali
            </a>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
