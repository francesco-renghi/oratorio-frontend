import { useRef, useState } from "react";
import { toast } from "sonner";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { CONTACT, ORG } from "@/lib/content";
import { SocialLinks } from "./SocialLinks";

const EMPTY = { name: "", email: "", subject: "", message: "" };
const MIN_FILL_MS = 3000;
const inputCls =
	"w-full rounded-xl border-2 border-[#E7E2DA] bg-white px-4 py-3 text-[#19191B] outline-none transition-colors duration-300 focus:border-[#009FE3] disabled:opacity-60";

const Info = ({ icon: Icon, label, color, children }) => (
	<div className="flex gap-4 items-start border-t border-[#E7E2DA] pt-5">
		<span
			className="h-11 w-11 shrink-0 rounded-full grid place-items-center"
			style={{ background: color }}
		>
			<Icon className="h-5 w-5 text-[#19191B]" />
		</span>
		<div>
			<p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5960]">
				{label}
			</p>
			<p className="font-semibold text-[#19191B]">{children}</p>
		</div>
	</div>
);

const EmailLink = ({ testid }) => (
	<a
		data-testid={testid}
		href={`mailto:${CONTACT.email}`}
		className="underline decoration-[#009FE3] decoration-2 underline-offset-4 hover:text-[color:var(--site-text-blue)] transition-colors"
	>
		{CONTACT.email}
	</a>
);

export const Contact = () => {
	const [f, setF] = useState(EMPTY);
	const [trap, setTrap] = useState("");
	const [sending, setSending] = useState(false);
	const shownAt = useRef(Date.now());
	const active = Boolean(CONTACT.formEndpoint);
	const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));

	const submit = async (e) => {
		e.preventDefault();
		if (!active || sending) return;
		// Antispam: campo trappola invisibile e tempo minimo di compilazione.
		if (trap || Date.now() - shownAt.current < MIN_FILL_MS) return;
		setSending(true);
		try {
			const res = await fetch(CONTACT.formEndpoint, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
				},
				body: JSON.stringify({ ...CONTACT.formExtraFields, ...f }),
			});
			if (!res.ok) throw new Error("Invio rifiutato");
			const data = await res.json();
			const accepted = data?.ok === true || typeof data?.next === "string";
			if (!accepted || data.ok === false || data.error || data.errors?.length) {
				throw new Error("Invio non confermato");
			}
			toast.success("Messaggio inviato! Ti risponderemo presto.");
			setF(EMPTY);
			shownAt.current = Date.now();
		} catch {
			toast.error(
				CONTACT.email
					? `Invio non riuscito. Riprova o scrivi a ${CONTACT.email}.`
					: "Invio non riuscito. Riprova più tardi.",
			);
		} finally {
			setSending(false);
		}
	};

	return (
		<section
			id="contatti"
			data-testid="contact-section"
			className="py-24 md:py-36"
		>
			<div className="mx-auto max-w-[1400px] px-5 md:px-10 grid lg:grid-cols-12 gap-14">
				<div className="lg:col-span-5">
					<Reveal>
						<Eyebrow color="var(--site-text-blue)">Contatti</Eyebrow>
					</Reveal>
					<Reveal delay={0.1}>
						<h2 className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl">
							Passa a{" "}
							<span className="font-serif italic font-normal text-[color:var(--site-text-blue)]">
								trovarci.
							</span>
						</h2>
					</Reveal>
					<Reveal delay={0.2}>
						<div className="mt-10 space-y-5">
							<Info
								icon={MapPin}
								label="Dove siamo"
								color="#F39200"
							>
								<a
									data-testid="contact-address-link"
									href={ORG.mapsUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="underline decoration-[#009FE3] decoration-2 underline-offset-4 hover:text-[color:var(--site-text-blue)] transition-colors"
								>
									{ORG.address}
								</a>
							</Info>
							{CONTACT.email && (
								<Info icon={Mail} label="Email" color="#009FE3">
									<EmailLink testid="contact-email-link" />
								</Info>
							)}
							<Info icon={Phone} label="Telefono" color="#fae8ef">
								<a
									data-testid="contact-phone-link"
									href={ORG.phoneHref}
									className="hover:text-[#D60B52] transition-colors"
								>
									{ORG.phone}
								</a>
							</Info>
							<div className="border-t border-[#E7E2DA] pt-5">
								<p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5960]">
									Seguici
								</p>
								<SocialLinks
									testid="contact-social"
									className="mt-3"
								/>
							</div>
						</div>
					</Reveal>
				</div>
				<Reveal delay={0.15} className="lg:col-span-7">
					<form
						id="modulo-contatti"
						onSubmit={submit}
						data-testid="contact-form"
						className="rounded-3xl border-2 border-[#19191B] bg-white p-6 md:p-10 shadow-[12px_12px_0_#009FE3]"
					>
						{!active && (
							<p
								data-testid="contact-form-inactive"
								className="mb-5 rounded-xl bg-[#F3EFEA] px-4 py-3 text-sm text-[#19191B]"
							>
								Il modulo non è ancora attivo.{" "}
								{CONTACT.email ? (
									<>
										Per ora scrivici a{" "}
										<EmailLink testid="contact-form-email-link" />
										.
									</>
								) : (
									<>
										Per ora chiamaci al{" "}
										<a
											data-testid="contact-form-phone-link"
											href={ORG.phoneHref}
											className="font-semibold underline underline-offset-4"
										>
											{ORG.phone}
										</a>
										.
									</>
								)}
							</p>
						)}
						<fieldset
							disabled={!active || sending}
							className="grid sm:grid-cols-2 gap-4"
						>
							<input
								required
								minLength={2}
								placeholder="Nome e cognome"
								data-testid="contact-name"
								value={f.name}
								onChange={set("name")}
								className={inputCls}
							/>
							<input
								required
								type="email"
								placeholder="Email"
								data-testid="contact-email"
								value={f.email}
								onChange={set("email")}
								className={inputCls}
							/>
							<input
								placeholder="Oggetto"
								data-testid="contact-subject"
								value={f.subject}
								onChange={set("subject")}
								className={`${inputCls} sm:col-span-2`}
							/>
							<textarea
								required
								minLength={5}
								rows={6}
								placeholder="Scrivi il tuo messaggio…"
								data-testid="contact-message"
								value={f.message}
								onChange={set("message")}
								className={`${inputCls} sm:col-span-2`}
							/>
							<input
								type="text"
								name="website"
								tabIndex={-1}
								autoComplete="off"
								aria-hidden="true"
								value={trap}
								onChange={(e) => setTrap(e.target.value)}
								className="absolute -left-[9999px] h-0 w-0 opacity-0"
							/>
							<button
								type="submit"
								disabled={sending}
								data-testid="contact-submit-btn"
								className="sm:col-span-2 group inline-flex items-center justify-center gap-3 rounded-full bg-[#19191B] text-white py-4 font-bold transition-[transform,background-color] duration-300 hover:bg-[#D60B52] hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-40 disabled:hover:bg-[#19191B] disabled:hover:translate-y-0 disabled:cursor-not-allowed"
							>
								{sending ? "Invio…" : "Invia messaggio"}{" "}
								<Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
							</button>
						</fieldset>
					</form>
				</Reveal>
			</div>
		</section>
	);
};
