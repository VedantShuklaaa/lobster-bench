"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bar } from "@/components/ui/Bar";
import { LatencyTable } from "@/components/ui/latencyTable";
import { Section } from "@/components/ui/Section";
import { Segmented } from "@/components/ui/Segmented";
import { Stat } from "@/components/ui/stat";
import { fmtCount, fmtInt } from "@/lib/itch";
import { results } from "@/lib/results";

export function Itch() {
	const { itch, environments } = results;
	const env = environments.find((e) => e.id === itch.environment);
	const [books, setBooks] = useState(String(itch.runs[0].books));
	const current = itch.runs.find((r) => String(r.books) === books) ?? itch.runs[0];
	const maxMops = Math.max(...itch.runs.map((r) => r.mops.median));

	return (
		<Section
			id="itch"
			index="04"
			eyebrow="Real market data"
			title="One trading day, replayed."
			lead="The full NASDAQ ITCH 5.0 feed for 2019-01-30, translated into engine commands and replayed through one order book per symbol. Parsing is not in the timing."
		>
			<div className="mb-12 grid grid-cols-2 gap-8 md:grid-cols-4">
				<Stat label="Messages" value={fmtCount(itch.messages)} hint="read from the file" />
				<Stat label="Commands" value={fmtCount(current.commands)} hint={`${current.books} books`} />
				<Stat
					label="Fills / rejects"
					value={`${itch.fills} / ${itch.rejects}`}
					hint="ITCH orders never cross"
				/>
				<Stat
					label="Checkpoints"
					value={String(current.checkpoints)}
					hint={`${itch.mismatches} mismatches`}
				/>
			</div>

			<div className="grid gap-12 md:grid-cols-[1.3fr_1fr]">
				<div className="space-y-8">
					{itch.runs.map((r, i) => {
						const selected = r.books === current.books;
						return (
							<button
								key={r.books}
								type="button"
								onClick={() => setBooks(String(r.books))}
								aria-pressed={selected}
								className={`block w-full text-left transition-opacity ${selected ? "opacity-100" : "opacity-50 hover:opacity-80"}`}
							>
								<div className="mb-3 flex items-baseline justify-between">
									<span className="font-mono text-sm">{r.books} books</span>
									<span className="font-mono text-sm tabular-nums text-white/60">
										<span className="text-white">{r.mops.median.toFixed(1)}</span> M cmds/s
										{" · "}
										{r.nsPerCmd} ns
									</span>
								</div>
								<Bar ratio={r.mops.median / maxMops} delay={i * 0.08} />
							</button>
						);
					})}
					<p className="text-xs leading-relaxed text-white/50">
						{env?.name}, pinned to one core. Median of 5 runs after a discarded warmup.
						Source: {itch.source}.
					</p>
				</div>

				<div className="md:sticky md:top-24 md:self-start">
					<div className="mb-6 md:hidden">
						<Segmented
							id="itch-mobile"
							label="Books"
							options={itch.runs.map((r) => ({ value: String(r.books), label: `${r.books} books` }))}
							value={books}
							onChange={setBooks}
						/>
					</div>
					<AnimatePresence mode="wait">
						<motion.div
							key={current.books}
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0, y: -10 }}
							transition={{ duration: 0.25 }}
							className="border-l border-white/20 pl-6"
						>
							<p className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
								{current.books} books · {current.shareOfFlowPct}% of order flow
							</p>
							<p className="mt-3 text-sm text-white/50">
								Peak {fmtInt(current.peakLive)} live orders across {fmtInt(current.commands)} commands.
							</p>
							<div className="mt-6">
								<LatencyTable latency={current.latencyNs} />
							</div>
							<p className="mt-5 text-base leading-relaxed text-white/80">{current.note}</p>
						</motion.div>
					</AnimatePresence>
				</div>
			</div>
		</Section>
	);
}