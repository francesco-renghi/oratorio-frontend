import { Download } from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { MATERIALI_SCUOLE } from "@/data/materialiScuole";
import { asset } from "@/lib/content";

export default function MaterialiScuole() {
	return (
		<section
			data-testid="materiali-scuole-page"
			className="pt-36 md:pt-44 pb-24 md:pb-36"
		>
			<div className="mx-auto max-w-[1400px] px-5 md:px-10">
				<Reveal>
					<h1 className="font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl">
						Materiali{" "}
						<span className="font-serif italic font-normal text-[#009FE3]">
							Didattici
						</span>
					</h1>
				</Reveal>
				{MATERIALI_SCUOLE.length > 0 ? (
					<ul className="mt-12 grid gap-8 sm:grid-cols-2">
						{MATERIALI_SCUOLE.map((materiale) => (
							<li key={materiale.id} className="min-w-0">
								<Reveal className="flex h-full flex-col items-start rounded-3xl border-2 border-[#19191B] bg-white p-5 sm:p-8 shadow-[8px_8px_0_#009FE3]">
									<h2 className="break-words font-display text-2xl md:text-3xl font-extrabold tracking-tight">
										{materiale.title}
									</h2>
									{materiale.audience && (
										<p className="mt-3 font-mono text-xs uppercase tracking-[0.15em] text-[#5A5960]">
											{materiale.audience}
										</p>
									)}
									<p className="mt-4 mb-6 flex-1 text-[#5A5960] leading-relaxed">
										{materiale.description}
									</p>
									<a
										href={asset(materiale.pdf)}
										download
										aria-label={`Scarica il PDF di ${materiale.title}`}
										className="inline-flex items-center gap-2 rounded-full border-2 border-[#19191B] px-5 py-3 font-bold transition-colors duration-300 hover:bg-[#009FE3]"
									>
										<Download className="h-4 w-4 shrink-0" />
										Scarica il PDF
									</a>
								</Reveal>
							</li>
						))}
					</ul>
				) : (
					<Reveal delay={0.1}>
						<p className="mt-8 text-base md:text-lg text-[#5A5960]">
							I materiali didattici saranno pubblicati qui.
						</p>
					</Reveal>
				)}
			</div>
		</section>
	);
}
