import { motion, useReducedMotion } from "framer-motion";

export const Reveal = ({ children, delay = 0, className = "", y = 40 }) => {
	const reducedMotion = useReducedMotion();
	if (reducedMotion) return <div className={className}>{children}</div>;

	return (
		<motion.div
			className={className}
			initial={{ opacity: 0, y }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, amount: 0.12 }}
			transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
		>
			{children}
		</motion.div>
	);
};

export const Eyebrow = ({ children, color = "#D60B52", textColor = color }) => (
	<p
		className="font-mono text-xs uppercase tracking-[0.25em] font-bold flex items-center gap-3"
		style={{ color: textColor }}
	>
		<span
			aria-hidden="true"
			className="h-px w-5"
			style={{ background: color }}
		/>
		{children}
	</p>
);
