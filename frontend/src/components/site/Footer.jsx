import { Logo } from "./Logo";
import { Link } from "react-router-dom";
import { CAMPINO_NAME, CONTACT, ORG } from "@/lib/content";
import { SocialLinks } from "./SocialLinks";
import { isPlainClick, navHref, useGo } from "@/lib/nav";

export const Footer = () => {
  const go = useGo();
  return (
    <footer
      data-testid="site-footer"
      className="bg-[#121316] text-[#FAF8F5] pt-20 pb-10 overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Logo dark size="h-28" />
            <p className="mt-6 max-w-sm text-zinc-300">
              Oratorio PerDiQua - Organizzazione di Volontariato iscritta al
              RUNTS n. repertorio {ORG.runts_n_repertorio}.
            </p>
            <SocialLinks dark testid="footer-social" className="mt-6" />
          </div>
          <div className="md:col-span-4 text-zinc-300 space-y-1">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#F39200] mb-3">
              Contatti
            </p>
            <p>
              <a
                data-testid="footer-address-link"
                href={ORG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-white transition-colors"
              >
                {ORG.address}
              </a>
            </p>
            <p>
              <a
                data-testid="footer-phone-link"
                href={ORG.phoneHref}
                className="inline-flex min-h-11 items-center hover:text-white transition-colors"
              >
                Tel. {ORG.phone}
              </a>
            </p>
            {CONTACT.email && (
              <p>
                <a
                  data-testid="footer-email-link"
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex min-h-11 items-center hover:text-white transition-colors"
                >
                  {CONTACT.email}
                </a>
              </p>
            )}
            <p>C.F. {ORG.cf}</p>
          </div>
          <div className="md:col-span-3 flex flex-col items-start">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#009FE3] mb-1">
              Naviga
            </p>
            {[
              ["attivita", "Attività"],
              ["eventi", "Eventi"],
              ["libro", "Il Nostro Libro"],
              ["teatro", "Teatro"],
              ["campino", CAMPINO_NAME],
              ["parrocchia", "Parrocchia"],
              ["sostieni", "5×1000"],
              ["contatti", "Contatti"],
            ].map(([id, l]) => (
              <a
                key={id}
                href={navHref(id)}
                data-testid={`footer-link-${id}`}
                onClick={(event) => {
                  if (!isPlainClick(event)) return;
                  event.preventDefault();
                  go(id);
                }}
                className="inline-flex min-h-11 items-center text-center text-zinc-300 hover:text-white transition-colors"
              >
                {l}
              </a>
            ))}
            <Link
              to="/privacy"
              className="inline-flex min-h-11 items-center text-zinc-300 hover:text-white transition-colors"
            >
              Privacy e cookie
            </Link>
          </div>
        </div>
        <p
          aria-hidden
          className="mt-16 font-display font-extrabold tracking-[-0.06em] leading-[0.8] text-[22vw] md:text-[19vw] select-none"
        >
          <span className="text-[#D60B52]">Per</span>
          <span className="text-[#009FE3]">Di</span>
          <span className="text-[#F39200]">Qua</span>
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-between gap-2 text-sm text-zinc-400">
          <p>© {new Date().getFullYear()} Oratorio PerDiQua - ODV di Cerbara</p>
          <p>Fatto con cura dai volontari</p>
        </div>
      </div>
    </footer>
  );
};
