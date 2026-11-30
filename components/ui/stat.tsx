type StatProps = {
	label: string;
	value: string;
	hint?: string;
};

/** A big number with a small label above and an optional hint below. */
export function Stat({ label, value, hint }: StatProps) {
	return (
		<div className="border-l border-white/20 pl-4">
			<p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">{label}</p>
			<p className="mt-2 font-mono text-2xl tabular-nums">{value}</p>
			{hint && <p className="mt-1 text-xs text-white/50">{hint}</p>}
		</div>
	);
}