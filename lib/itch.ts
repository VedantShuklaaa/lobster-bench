/** 368366634 -> "368.4 M". */
export function fmtCount(n: number): string {
	if (n >= 1e9) return `${(n / 1e9).toFixed(1)} B`;
	if (n >= 1e6) return `${(n / 1e6).toFixed(1)} M`;
	if (n >= 1e3) return `${(n / 1e3).toFixed(0)} k`;
	return String(n);
}

/** 529375 -> "529,375". */
export function fmtInt(n: number): string {
	return n.toLocaleString("en-US");
}