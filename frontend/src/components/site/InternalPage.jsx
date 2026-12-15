import { TitlePeriod } from "./TitlePeriod";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { DialogContent } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { Eyebrow, Reveal } from "./Reveal";

export const pageTop = "pt-28 md:pt-36";
export const pageContainer = "mx-auto w-full max-w-[1400px] px-5 md:px-10";
export const pageTitle =
	"break-words font-display text-4xl font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl";
export const sectionTitle =
	"break-words font-display text-3xl font-extrabold leading-[0.95] tracking-[-0.03em] sm:text-4xl lg:text-5xl";
export const pageLead = "max-w-xl text-base leading-relaxed text-[#5A5960] md:text-lg";
export const controlFocus =
	"focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
export const outlineAction =
	"inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full border-2 border-[#19191B] px-6 py-2.5 text-center font-bold transition-colors duration-300 hover:border-[#009FE3] hover:bg-[#009FE3] motion-reduce:transition-none";

export function PageReveal({ children, className, ...props }) {
	return <Reveal className={className} {...props}>{children}</Reveal>;
}

export function PageHeading({ eyebrow, color, withRule = false, children, titleTestId, compact = false, withPeriod = false }) {
	return (
		<header className="min-w-0">
			{eyebrow && (
				<PageReveal>
					<Eyebrow color={color}>{eyebrow}</Eyebrow>
				</PageReveal>
			)}
			<PageReveal delay={eyebrow ? 0.1 : 0}>
				{withRule && (
					<div aria-hidden="true" className="mb-6 h-px w-full max-w-xl" style={{ backgroundColor: color }} />
				)}
				<h1 data-testid={titleTestId} className={cn(pageTitle, eyebrow && (compact ? "mt-2 sm:mt-3" : "mt-6"))}>
					{children}{withPeriod && <TitlePeriod color={color} />}
				</h1>
			</PageReveal>
		</header>
	);
}

export function PageBackLink({ children, className, ...props }) {
	return (
		<Link
			className={cn(
				"inline-flex min-h-11 w-fit max-w-full items-center gap-2 rounded-sm text-sm font-bold text-[#5A5960] underline-offset-4 transition-colors hover:text-[#19191B] hover:underline motion-reduce:transition-none",
				controlFocus,
				className,
			)}
			{...props}
		>
			<ArrowLeft aria-hidden="true" className="h-4 w-4 shrink-0" />
			{children}
		</Link>
	);
}

export function PageDialogContent({ className, closeClassName, ...props }) {
	return (
		<DialogContent
			closeLabel="Chiudi"
			closeClassName={cn(
				"right-2 top-2 grid h-11 w-11 place-items-center rounded-full motion-reduce:transition-none",
				closeClassName,
			)}
			overlayClassName="motion-reduce:!animate-none"
			className={cn("motion-reduce:!animate-none motion-reduce:transition-none", className)}
			{...props}
		/>
	);
}

export function ImageDialogContent({ className, ...props }) {
	return (
		<PageDialogContent
			aria-describedby={undefined}
			closeLabel="Chiudi visualizzatore"
			closeClassName="z-10 border-2 border-[#19191B] bg-[#FAF8F5] text-[#19191B] opacity-100 hover:border-[#009FE3] hover:bg-[#009FE3] focus:ring-white focus:ring-offset-[#19191B] motion-safe:transition-colors"
			className={cn("max-w-5xl overflow-hidden rounded-2xl border-0 bg-[#19191B] p-0 sm:rounded-2xl", className)}
			{...props}
		/>
	);
}
