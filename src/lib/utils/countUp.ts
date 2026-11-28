export interface CountParts {
	prefix: string;
	suffix: string;
	target: number;
	decimals: number;
}

/** Splits "$1.4M+" into prefix "$", number 1.4, suffix "M+". Returns undefined for a value with no number. */
export function parseCountable(value: string): CountParts | undefined {
	const match = /^([^0-9]*)(\d+(?:\.(\d+))?)(.*)$/.exec(value);
	if (!match) return undefined;
	return {
		prefix: match[1],
		target: Number(match[2]),
		decimals: match[3]?.length ?? 0,
		suffix: match[4]
	};
}

/** The text to show at `progress` (0 to 1). At 1 it is always exactly the original value. */
export function formatCount(parts: CountParts, progress: number): string {
	const current = parts.target * Math.min(Math.max(progress, 0), 1);
	return `${parts.prefix}${current.toFixed(parts.decimals)}${parts.suffix}`;
}

const DURATION_MS = 1100;
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

/**
 * Svelte action: counts a stat up from zero the first time it scrolls into view. Server HTML and
 * no-JS / reduced-motion visitors always see the real final value.
 */
export function countUp(node: HTMLElement, value: string) {
	let frame = 0;
	let observer: IntersectionObserver | undefined;

	function setup(current: string) {
		const parts = parseCountable(current);
		if (
			!parts ||
			typeof IntersectionObserver === 'undefined' ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			node.textContent = current;
			return;
		}

		node.textContent = formatCount(parts, 0);
		observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				observer?.disconnect();
				const start = performance.now();
				const tick = (now: number) => {
					const t = Math.min((now - start) / DURATION_MS, 1);
					node.textContent = formatCount(parts, easeOutExpo(t));
					if (t < 1) frame = requestAnimationFrame(tick);
				};
				frame = requestAnimationFrame(tick);
			},
			{ threshold: 0.6 }
		);
		observer.observe(node);
	}

	setup(value);

	return {
		update(next: string) {
			cancelAnimationFrame(frame);
			observer?.disconnect();
			setup(next);
		},
		destroy() {
			cancelAnimationFrame(frame);
			observer?.disconnect();
		}
	};
}
