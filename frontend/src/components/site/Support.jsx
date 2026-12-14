import { TitlePeriod } from "./TitlePeriod";
import { toast } from "sonner";
import { Copy, Heart, Landmark } from "lucide-react";
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Reveal, Eyebrow } from "./Reveal";
import { PageDialogContent } from "./InternalPage";
import { ORG } from "@/lib/content";

const copy = async (text, label) => {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${label} copiato!`);
  } catch {
    toast.error("Copia non riuscita, selezionalo a mano.");
  }
};

const CopyRow = ({ label, value, testid }) => (
  <div className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border-2 border-[#19191B] bg-white px-4 py-3">
    <div className="min-w-0 flex-auto">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5960]">
        {label}
      </p>
      <p
        className="font-mono font-bold text-[#19191B] [overflow-wrap:anywhere]"
        data-testid={`${testid}-value`}
      >
        {value}
      </p>
    </div>
    <button
      type="button"
      data-testid={testid}
      onClick={() => copy(value, label)}
      className="ml-auto shrink-0 h-11 w-11 rounded-full bg-[#19191B] text-white grid place-items-center motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:scale-110 motion-safe:active:scale-95"
      aria-label={`Copia ${label}`}
    >
      <Copy className="h-4 w-4" />
    </button>
  </div>
);

export const Support = () => {
  return (
    <section
      id="sostieni"
      data-testid="support-section"
      className="relative overflow-hidden py-24 md:py-36 bg-[#D60B52] text-white"
    >
      <svg
        aria-hidden
        viewBox="0 0 64 64"
        className="pointer-events-none absolute -right-24 -bottom-24 h-[520px] w-[520px] opacity-15"
      >
        <path
          d="M10 9h33l8 7.5-8 7.5H10z M54 27H21l-8 7.5 8 7.5h33z M14 45h25l7 6.5-7 6.5H14z"
          fill="#fff"
        />
      </svg>
      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="min-w-0 lg:col-span-7">
          <Reveal>
            <Eyebrow color="#FFFFFF">Sostienici</Eyebrow>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-display font-extrabold tracking-[-0.04em] leading-[0.9] break-words text-4xl min-[375px]:text-5xl sm:text-6xl lg:text-8xl">
              Il tuo 5×1000{" "}
              <span className="font-serif italic font-normal">
                non costa nulla<TitlePeriod />
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl text-base md:text-lg text-white/90 leading-relaxed">
              Nella dichiarazione dei redditi firma nel riquadro “Enti del Terzo
              Settore” e scrivi il nostro codice fiscale. Ogni firma diventa
              merende, materiali, gite e un cortile sempre aperto.
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.2} className="min-w-0 lg:col-span-5">
          <div className="rounded-3xl bg-[#FAF8F5] text-[#19191B] p-4 sm:p-6 md:p-8 shadow-[12px_12px_0_#19191B]">
            <p className="font-display text-2xl font-extrabold">
              Due modi per aiutarci
            </p>
            <div className="mt-6 space-y-3">
              <CopyRow
                label="Codice fiscale 5×1000"
                value={ORG.cf}
                testid="copy-cf-btn"
              />
              <CopyRow label="IBAN" value={ORG.iban} testid="copy-iban-btn" />
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <button
                  type="button"
                  data-testid="donate-now-btn"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#19191B] text-white px-4 py-4 font-bold motion-safe:transition-[transform,background-color] motion-safe:duration-300 hover:bg-[#009FE3] hover:text-[#19191B] motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-[0.98]"
                >
                  <Heart className="h-5 w-5 shrink-0" />
                  <span>Fai una donazione libera</span>
                </button>
              </DialogTrigger>
              <PageDialogContent
                data-testid="donate-dialog"
                closeClassName="data-[state=open]:bg-transparent data-[state=open]:text-[#5A5960] data-[state=open]:hover:bg-[#F3EFEA]"
                className="donation-dialog grid-cols-1 overflow-hidden rounded-3xl bg-[#FAF8F5] border-2 border-[#19191B] p-0"
              >
                <div
                  className="donation-dialog-scroll min-w-0 overflow-y-auto overscroll-contain p-5 sm:p-8"
                  data-lenis-prevent
                >
                  <DialogHeader className="pr-8">
                    <DialogTitle className="font-display text-3xl font-extrabold text-left">
                      Grazie di cuore
                    </DialogTitle>
                    <DialogDescription className="text-left text-[#5A5960]">
                      Puoi donare con un bonifico bancario. Le donazioni alle
                      ODV sono detraibili/deducibili secondo la normativa
                      vigente: conserva la ricevuta.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="mt-6 space-y-3">
                    <CopyRow
                      label="IBAN"
                      value={ORG.iban}
                      testid="dialog-copy-iban-btn"
                    />
                    <CopyRow
                      label="Causale"
                      value="Erogazione liberale Oratorio PerDiQua - ODV"
                      testid="dialog-copy-causale-btn"
                    />
                  </div>
                  <p className="mt-4 flex items-center gap-2 text-sm text-[#5A5960]">
                    <Landmark className="h-4 w-4 shrink-0 text-[#D60B52]" />{" "}
                    Intestato a: ORATORIO PER DI QUA - ODV
                  </p>
                </div>
              </PageDialogContent>
            </Dialog>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
