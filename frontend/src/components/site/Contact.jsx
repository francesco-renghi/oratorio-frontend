import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, ORG } from "@/lib/content";
import { Reveal, Eyebrow } from "./Reveal";
import { SocialLinks } from "./SocialLinks";

const Info = ({ icon: Icon, label, color, children }) => (
	<div className="flex items-start gap-4 border-t border-[#E7E2DA] pt-5">
		<span className="grid h-11 w-11 shrink-0 place-items-center rounded-full" style={{ background: color }}>
			<Icon aria-hidden="true" className="h-5 w-5 text-[#19191B]" />
		</span>
		<div className="min-w-0">
			<p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5960]">
				{label}
			</p>
			<p className="font-semibold text-[#19191B] [overflow-wrap:anywhere]">{children}</p>
		</div>
	</div>
);

const contactLink =
	"underline decoration-[#009FE3] decoration-2 underline-offset-4 transition-colors hover:text-[color:var(--site-text-blue)]";

export const Contact = () => (
	<section id="contatti" data-testid="contact-section" className="py-24 md:py-36">
		<div className="mx-auto grid max-w-[1400px] gap-10 px-5 md:px-10 lg:grid-cols-12 lg:gap-14">
			<div className="lg:col-span-5">
				<Reveal>
					<Eyebrow color="#009FE3" textColor="var(--site-text-blue)">Contatti</Eyebrow>
				</Reveal>
				<Reveal delay={0.1}>
					<h2 className="mt-6 font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
						Passa a{" "}
						<span className="font-serif font-normal italic text-[color:var(--site-text-blue)]">
							trovarci.
						</span>
					</h2>
				</Reveal>
			</div>
			<Reveal delay={0.15} className="grid min-w-0 gap-5 sm:grid-cols-2 lg:col-span-7">
				<Info icon={MapPin} label="Dove siamo" color="#F39200">
					<a
						data-testid="contact-address-link"
						href={ORG.mapsUrl}
						target="_blank"
						rel="noopener noreferrer"
						className={contactLink}
					>
						{ORG.address}
					</a>
				</Info>
				{CONTACT.email && (
					<a data-testid="contact-email-link" href={'mailto:' + CONTACT.email} className="group">
						<Info icon={Mail} label="Email" color="#009FE3">
							<span className={`${contactLink} group-hover:text-[color:var(--site-text-blue)]`}>{CONTACT.email}</span>
						</Info>
					</a>
				)}
				<a data-testid="contact-phone-link" href={ORG.phoneHref} className="group">
					<Info icon={Phone} label="Telefono" color="#fae8ef">
						<span className="transition-colors group-hover:text-[#D60B52]">{ORG.phone}</span>
					</Info>
				</a>
				<div className="border-t border-[#E7E2DA] pt-5">
					<p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5960]">
						Seguici
					</p>
					<SocialLinks testid="contact-social" className="mt-3" />
				</div>
			</Reveal>
		</div>
	</section>
);
