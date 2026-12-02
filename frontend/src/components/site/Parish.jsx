import { ArrowUpRight, Church } from "lucide-react";
import { Reveal, Eyebrow } from "./Reveal";
import { PARISH } from "@/lib/content";

export const Parish = () => (
	<section
		id="parrocchia"
		data-testid="parish-section"
		className="pb-24 md:pb-36"
	>
		<div className="mx-auto max-w-[1400px] px-5 md:px-10">
			<Reveal>
				<div className="rounded-3xl border-2 border-[#19191B] bg-white p-6 md:p-12 shadow-[12px_12px_0_#D60B52] grid lg:grid-cols-12 gap-8 items-center">
					<div className="lg:col-span-7">
						<Eyebrow color="#D60B52">La nostra Parrocchia</Eyebrow>
						<h2 className="mt-6 font-display font-extrabold tracking-[-0.03em] leading-[0.95] text-4xl sm:text-5xl lg:text-6xl">
							Parrocchia{" "}
							<span className="font-serif italic font-normal text-[#D60B52]">
								San Biagio in Cerbara.
							</span>
						</h2>
						<p className="mt-6 max-w-xl text-base md:text-lg text-[#5A5960] leading-relaxed">
							{PARISH.text}
						</p>
						{PARISH.links.length > 0 && (
							<div className="mt-8 flex flex-wrap gap-3">
								{PARISH.links.map((l) => (
									<a
										key={l.url}
										data-testid="parish-link"
										href={l.url}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center gap-2 rounded-full border-2 border-[#19191B] px-6 py-3 font-bold transition-colors duration-300 hover:bg-[#19191B] hover:text-white"
									>
										{l.label}{" "}
										<ArrowUpRight className="h-4 w-4" />
									</a>
								))}
							</div>
						)}
					</div>
					<div className="hidden lg:grid lg:col-span-4 lg:col-start-9 place-items-center">
						<span className="h-40 w-40 rounded-full bg-[#fae8ef] grid place-items-center">
							<Church
								className="h-16 w-16 text-[#D60B52]"
								strokeWidth={1.5}
							/>
						</span>
					</div>
				</div>
			</Reveal>
		</div>
	</section>
);
