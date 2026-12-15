import { MapPin } from "lucide-react";
import { PageReveal, pageContainer, sectionTitle } from "./InternalPage";

const monthFormat = new Intl.DateTimeFormat("it-IT", {
	month: "long",
	timeZone: "UTC",
});
const weekdayFormat = new Intl.DateTimeFormat("it-IT", {
	weekday: "short",
	timeZone: "UTC",
});
const fullDateFormat = new Intl.DateTimeFormat("it-IT", {
	dateStyle: "full",
	timeZone: "UTC",
});

const toDate = (date) => new Date(`${date}T00:00:00Z`);

const Ticket = ({ group, color }) => {
	const first = toDate(group.dates[0]);
	return (
		<article
			className="flex h-full flex-col overflow-hidden rounded-3xl border-2 border-[#19191B] bg-white shadow-[6px_6px_0_var(--ticket-color)] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out [@media(hover:hover)]:motion-safe:group-hover:-translate-y-1"
			style={{ "--ticket-color": color }}
		>
			<div aria-hidden="true" className="h-1.5 shrink-0 bg-[var(--ticket-color)]" />
			<header className="flex items-baseline justify-between gap-4 px-5 py-4 sm:px-6">
				<h3 className="min-w-0 break-words font-display text-3xl font-extrabold capitalize tracking-tight">
					{monthFormat.format(first)}
				</h3>
				<span className="font-mono text-sm font-bold text-[#5A5960]">
					{first.getUTCFullYear()}
				</span>
			</header>
			<div className="relative grow border-t-2 border-dashed border-[#E7E2DA] px-5 py-5 sm:px-6">
				<span aria-hidden="true" className="pointer-events-none absolute -left-3 -top-3 h-6 w-6 rounded-full border-2 border-[#19191B] bg-[#FAF8F5]" />
				<span aria-hidden="true" className="pointer-events-none absolute -right-3 -top-3 h-6 w-6 rounded-full border-2 border-[#19191B] bg-[#FAF8F5]" />
				<ul className="flex flex-wrap gap-2">
					{group.dates.map((day) => {
						const date = toDate(day);
						return (
							<li key={day}>
								<time
									dateTime={day}
									className="flex min-w-[3rem] flex-col items-center rounded-xl border border-[#E7E2DA] bg-[#F3EFEA] px-2 py-2"
								>
									<span className="sr-only">{fullDateFormat.format(date)}</span>
									<span aria-hidden="true" className="font-display text-2xl font-extrabold leading-none tabular-nums">
										{date.getUTCDate()}
									</span>
									<span aria-hidden="true" className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#5A5960]">
										{weekdayFormat.format(date)}
									</span>
								</time>
							</li>
						);
					})}
				</ul>
				{group.venue && (
					<div className="mt-5 flex items-start gap-2.5">
						<MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#5A5960]" />
						<div className="min-w-0 break-words">
							<p className="font-semibold">{group.venue}</p>
							{group.city && <p className="text-sm text-[#5A5960]">{group.city}</p>}
						</div>
					</div>
				)}
			</div>
		</article>
	);
};

export function ProductionDates({ performances = [], color }) {
	if (performances.length === 0) return null;
	const singleDate = performances.length === 1 && performances[0].dates.length === 1;

	return (
		<section
			aria-labelledby="production-dates-title"
			data-testid="production-dates"
			className="border-t border-[#E7E2DA] py-14 md:py-20"
		>
			<div className={`${pageContainer}${singleDate ? " grid gap-8 lg:grid-cols-12" : ""}`}>
				<PageReveal className={singleDate ? "lg:col-span-4" : undefined}>
					<h2
						id="production-dates-title"
						className={sectionTitle}
					>
						{singleDate ? "Data dello spettacolo" : "Date degli spettacoli"}
					</h2>
				</PageReveal>
				<ul className={singleDate ? "lg:col-span-7 lg:col-start-6" : "mt-9 flex flex-wrap gap-6"}>
					{performances.map((group) => (
						<li key={group.dates[0]} className={singleDate
							? "w-full max-w-md"
							: "w-full min-w-0 max-w-md sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]"}>
							<PageReveal className="group h-full" y={20}>
								<Ticket group={group} color={color} />
							</PageReveal>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
