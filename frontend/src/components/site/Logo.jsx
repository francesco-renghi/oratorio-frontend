const LOGO_URL = `${process.env.PUBLIC_URL}/logo.webp`;

export const Logo = ({ dark = false, size = "h-14" }) => (
	<span
		className={`flex items-center gap-3 ${dark ? "text-[#FAF8F5]" : "text-[#19191B]"}`}
	>
		<img
			src={LOGO_URL}
			alt="Logo Oratorio PerDiQua"
			className={`${size} w-auto object-contain`}
			data-testid="site-logo-img"
		/>
		<span className="leading-none text-left">
			<span className="block font-display text-xl font-extrabold tracking-tight">
				PerDiQua
			</span>
			<span className="block font-mono text-[10px] uppercase tracking-[0.25em] opacity-80">
				Oratorio · ODV
			</span>
		</span>
	</span>
);
