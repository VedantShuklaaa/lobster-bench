import type { ItchLatency } from "@/lib/results";

const COLS = [
	["p50", "p50"],
	["p90", "p90"],
	["p99", "p99"],
	["p999", "p99.9"],
] as const;

const ROWS = ["add", "cancel", "modify"] as const;

/** Latency percentiles in ns, one row per command type. */
export function LatencyTable({ latency }: { latency: ItchLatency }) {
	return (
		<table className="w-full text-sm">
			<caption className="sr-only">Latency per command in nanoseconds</caption>
			<thead>
				<tr className="border-b border-white/15 text-xs text-white/50">
					<th scope="col" className="py-2 pr-4 text-left font-normal">
						ns
					</th>
					{COLS.map(([, label]) => (
						<th key={label} scope="col" className="py-2 text-right font-normal">
							{label}
						</th>
					))}
				</tr>
			</thead>
			<tbody className="font-mono tabular-nums">
				{ROWS.map((name) => (
					<tr key={name} className="border-b border-white/10">
						<th scope="row" className="py-2 pr-4 text-left font-normal text-white/60">
							{name}
						</th>
						{COLS.map(([key]) => (
							<td key={key} className="py-2 text-right">
								{latency[name][key]}
							</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
	);
}